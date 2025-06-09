import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { fetchRoles, selectRole } from "@/features/role/roleSlice";
import { RootState, useAppDispatch } from "@/store";
import { toast } from "@/hooks/use-toast";
import {
  getUserSkills,
  removeUserSkill,
  updateProfileImage,
  updateUser,
} from "@/features/user/userAPI";
import {
  removeSkill,
  updateUserFailure,
  updateUserProfile,
  updateUserProfileImage,
  updateUserRequest,
  updateUserRole,
  updateUserSkills,
} from "@/features/user/userSlice";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, CircleXIcon } from "lucide-react";
import Loading from "@/components/loading/Loading";

const profileSchema = z.object({
  fullName: z.string().min(5, "Full name must be at least 5 characters long"),
  username: z.string().min(3, "Username must be at least 3 characters long"),
  email: z.string().email("Invalid email address"),
  college: z.string().min(1, " College name is required"),
  gender: z.string().min(1, "Gender is required"),
  year: z.string().min(1, "Year is required"),
  branch: z.string().min(1, "Branch is required"),
  role: z.string().min(1, "Role is required"),
  Skills: z.array(z.string()).optional(),
  profileImage: z.any().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const ManageProfile = () => {
  // const [currentStep, setCurrentStep] = useState(1);
  const [userSkills, setUserSkills] = useState([]);
  const { user } = useSelector((state: RootState) => state.auth);
  const roles = useSelector((state: RootState) => state.roles.roles);

  const { recommendedSkills, selectedSkills, selectedRoleName } = useSelector(
    (state: RootState) => state.roles
  );

  console.log(selectedSkills);
  console.log(recommendedSkills);

  const {
    loading,
    username,
    userId,
    gender,
    year,
    college,
    branch,
    profileImage,
  } = useSelector((state: RootState) => state.users);

  console.log(
    username,
    userId,
    gender,
    year,
    college,
    branch,
    profileImage);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.name,
      username: user?.username,
      email: user?.email,
      college: college || "",
      gender: gender || "",
      year: year || "",
      branch: branch || "",
      role: selectedRoleName || "",
      Skills: [],
      profileImage: null,
    },
  });

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  useEffect(() => {
    const fetch = async () => {
      if (!userId) return;
      try {
        const res = await getUserSkills(userId);
        setUserSkills(res.skills);
        dispatch(updateUserSkills(res.skills));
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    };

    fetch();
  }, [userId, dispatch]);

  const onSubmit = async (data: ProfileFormValues) => {
    console.log("clicked submit button", data);
    if (!userId) {
      toast({
        variant: "destructive",
        description: "User ID is undefined",
      });
      return;
    }

    const {
      fullName,
      email,

      college,
      year,
      branch,
      role,
      Skills,
      profileImage,
    } = data;

    const selectedRole = roles.find((r) => r._id === role);
    if (!selectRole) {
      toast({
        variant: "destructive",
        description: "Please select a valid role",
      });
      return;
    }

    dispatch(updateUserRequest());
    try {
      const res = await updateUser(
        userId,
        college,
        year,
        branch,
        fullName,
        email,
        Skills,
        role
      );
      console.log(res);
      const roleId = res.updatedUser.role;

      if (profileImage) {
        handleUploadImage(profileImage);
      }

      toast({
        description: "Profile updated successfully!",
        className: "bg-green-600 text-white font-semibold",
      });
      dispatch(
        updateUserProfile({
          Username: username,
          FullName: fullName,
          College: college,
          Year: year,
          Branch: branch,
          skills: Skills,
          ProfileImage: profileImage,
          roleId: roleId,
        })
      );
      if (selectedRole?.roleName) {
        dispatch(updateUserRole({ roleName: selectedRole.roleName })); // Only dispatch if roleName is defined
      } else {
        console.error("Selected role name is undefined");
        // Optionally handle the case where roleName is undefined
      }
    } catch (error) {
      console.log(error);
      dispatch(updateUserFailure());
      toast({
        description: "Profile updated successfully!",
        className: "bg-green-600 text-white font-semibold",
      });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      form.setValue("profileImage", file, { shouldValidate: true });
      console.log(file);
    }

    return;
  };

  const handleUploadImage = async (data: ProfileFormValues) => {
    const profileImage = form.getValues("profileImage");
    if (!profileImage) return;
    try {
      const res = await updateProfileImage(profileImage, userId);
      console.log(res);
      dispatch(updateUserProfileImage({ file: res.profileImage }));
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemoveSkills = async (skillId: string) => {
    if (!skillId) return;
    if (!userId) return;
    try {
      const res = removeUserSkill(userId, skillId);
      console.log(res);
      toast({
        description: "Skill removed successfully",
        className: "bg-green-600 text-white font-semibold",
      });
      dispatch(removeSkill(skillId));
    } catch (error) {
      console.error(error);
      toast({
        description: "Something went wrong while removing skill!",
        className: "bg-green-600 text-white font-semibold",
      });
    }
  };

  return (
    <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md">
      {loading ? (
        <Loading />
      ) : (
        <>
          <h1 className="text-3xl font-semibold mb-6">Manage profile</h1>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-5 px-10 w-full"
            >
              <FormField
                name="profileImage"
                control={form.control}
                render={() => (
                  <FormItem>
                    <div className="flex flex-col items-center m-10">
                      <Avatar className="w-20 h-20 rounded-full overflow-hidden bg ">
                        <AvatarImage
                          src={profileImage}
                          alt="Profile"
                          className="w-full h-full object-cover "
                        />
                        <AvatarFallback className="bg-blue-500 text-white font-semibold text-lg">
                          {username?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <Button
                        type="button"
                        className="mt-5 flex items-center gap-2 bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white"
                        onClick={() =>
                          document.getElementById("imageUploadInput")?.click()
                        }
                      >
                        <Camera size={16} />
                        Upload Photo
                      </Button>
                      <Input
                        id="imageUploadInput"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </div>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2  gap-6">
                <FormField
                  name="fullName"
                  control={form.control}
                  render={() => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                          placeholder="Your First Name"
                          defaultValue={user?.name}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="username"
                  control={form.control}
                  render={() => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        Username
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                          placeholder="username"
                          defaultValue={user?.username}
                          disabled
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="college"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        College
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                          placeholder="Enter Your College Name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="year"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-md text-blue-500">
                        Year
                      </FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="focus-visible:ring-blue-500 focus-visible:ring-offset-0">
                            <SelectValue placeholder="Select your year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1st">1st</SelectItem>
                            <SelectItem value="2nd">2nd</SelectItem>
                            <SelectItem value="3rd">3rd</SelectItem>
                            <SelectItem value="4th">4th</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="branch"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        Branch
                      </FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select branch" />
                          </SelectTrigger>
                          <SelectContent>
                           <SelectItem value="CSE">CSE</SelectItem>
                            <SelectItem value="ECE">ECE</SelectItem>
                            <SelectItem value="ME">ME</SelectItem>
                            <SelectItem value="AI/DS">AI/DS</SelectItem>
                          <SelectItem value="ENTC">ENTC</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="role"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        Role
                      </FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            dispatch(
                              selectRole({
                                userId: user?.userId,
                                roleId: value,
                              })
                            );
                          }}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            {roles.map((role) => (
                              <SelectItem key={role._id} value={role._id}>
                                {role.roleName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {recommendedSkills && recommendedSkills.length > 0 && (
                  <FormField
                    name="Skills"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-md text-blue-500">
                          Skills
                        </FormLabel>
                        <FormControl>
                          <div className="flex flex-wrap gap-2">
                            {recommendedSkills.map((skill, index) => (
                              <button
                                type="button"
                                key={index}
                                className={`px-3 py-1 rounded-lg border ${
                                  field.value?.includes(skill)
                                    ? "bg-blue-500 text-white"
                                    : "bg-gray-200 text-black"
                                }`}
                                onClick={() => {
                                  const newSkills = field.value?.includes(skill)
                                    ? field.value.filter((s) => s !== skill)
                                    : [...(field.value || []), skill];
                                  console.log(newSkills);
                                  field.onChange(newSkills);
                                }}
                              >
                                {skill}
                              </button>
                            ))}
                          </div>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                )}
              </div>
              <div className="flex flex-row m-5 p-2">
                {userSkills.map((s) => (
                  <span
                    key={s.skillId}
                    className="flex flex-row bg-slate-300 max-w-sm gap-2 m-2 px-4 py-1 rounded-xl cursor-pointer hover:shadow-sm"
                  >
                    <p className="font-normal">{s.skillName}</p>
                    <button>
                      <CircleXIcon
                        width={15}
                        onClick={() => handleRemoveSkills(s.skillId)}
                      />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex flex-row absolute bottom-0 items-center right-0  p-10">
                <Button
                  type="submit"
                  className=" bg-blue-500 text-white hover:bg-white hover:text-blue-500"
                >
                  Save
                </Button>
              </div>
            </form>
          </Form>
        </>
      )}
    </div>
  );
};

export default ManageProfile;
