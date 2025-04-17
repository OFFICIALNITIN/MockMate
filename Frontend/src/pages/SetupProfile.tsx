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
import StepProgress from "@/components/stepProgress/StepProgress";
import { useSelector } from "react-redux";
import { fetchRoles, selectRole } from "@/features/role/roleSlice";
import { RootState, useAppDispatch } from "@/store";
import { toast } from "@/hooks/use-toast";
import { UpdateUserData } from "@/features/user/userAPI";
import {
  updateIsProfileSetup,
  updateUserFailure,
  updateUserRequest,
  updateUserRole,
  updateUserSuccess,
} from "@/features/user/userSlice";
import { nextStep } from "@/features/skillsAssessment/skillSlice";
import { useNavigate } from "react-router-dom";

const profileSchema = z.object({
  fullName: z.string().min(5, "Full name must be at least 5 characters long"),
  username: z.string().min(3, "Username must be at least 3 characters long"),
  email: z.string().email("Invalid email address"),
  college: z.string().min(1, " College name is required"),
  gender: z.string().min(1, "Gender is required"),
  year: z.string().min(1, "Year is required"),
  branch: z.string().min(1, "Branch is required"),
  role: z.string().min(1, "Role is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const SetupProfile = () => {
  // const [currentStep, setCurrentStep] = useState(1);
  const { user } = useSelector((state: RootState) => state.auth);
  const roles = useSelector((state: RootState) => state.roles.roles);
  const { currentStep } = useSelector((state: RootState) => state.skills);

  const { loading } = useSelector((state: RootState) => state.users);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.name,
      username: user?.username,
      email: user?.email,
      college: "",
      gender: "",
      year: "",
      branch: "",
      role: "",
    },
  });

  console.log(currentStep);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  const onSubmit = async (data: ProfileFormValues) => {
    const userId = user?.userId;
    const username = user?.username;
    const email = user?.email;
    const name = user?.name;
    if (!userId) {
      toast({
        variant: "destructive",
        description: "User ID is undefined",
      });
      return;
    }

    const { gender, college, year, branch, role } = data;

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
      const res = await UpdateUserData(userId, gender, college, year, branch);
      const { isProfileSetup } = res.updatedUser;
      console.log(isProfileSetup);
      toast({
        description: "Profile updated successfully!",
        className: "bg-green-600 text-white font-semibold",
      });
      dispatch(selectRole({ userId: userId, roleId: role }));
      dispatch(
        updateUserSuccess({
          userId,
          username,
          email,
          name,
          gender,
          college,
          year,
          branch,
        })
      );
      dispatch(updateIsProfileSetup(isProfileSetup));
      if (selectedRole?.roleName) {
        dispatch(updateUserRole({ roleName: selectedRole.roleName })); // Only dispatch if roleName is defined
        dispatch(nextStep());

        navigate("/dashboard/setup-skills");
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

  return (
    <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md">
      {false ? (
        <div className="flex items-center justify-center h-screen">
          <l-bouncy size="60" speed="1.5" color="blue"></l-bouncy>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-semibold mb-6">
            Let's Set-up your profile.
          </h1>
          <div className="max-w-4xl flex flex-row items-center justify-center mx-3 py-2 ">
            <StepProgress currentStep={currentStep} />
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-5 px-10 w-full"
            >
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
                          disabled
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
                  name="email"
                  control={form.control}
                  render={() => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                          placeholder="Your Email"
                          defaultValue={user?.email}
                          disabled
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="gender"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className=" text-md text-blue-500">
                        Gender
                      </FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className=" w-[100%]">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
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
                      <FormLabel className=" text-md text-blue-500">
                        Year
                      </FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="4">4</SelectItem>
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
              </div>
              <div className="flex flex-row absolute bottom-0 items-center right-0  p-10">
                <Button
                  type="submit"
                  className=" bg-blue-500 text-white hover:bg-white hover:text-blue-500"
                >
                  Next
                </Button>
              </div>
            </form>
          </Form>
        </>
      )}
    </div>
  );
};

export default SetupProfile;
