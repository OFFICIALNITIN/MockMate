import { useEffect } from "react";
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
  updateUserProfile,
  updateUserRequest,
  updateUserRole,
} from "@/features/user/userSlice";
import { nextStep } from "@/features/skillsAssessment/skillSlice";
import { useNavigate } from "react-router-dom";

const profileSchema = z.object({
  fullName: z.string().min(5, "Full name must be at least 5 characters long"),
  username: z.string().min(3, "Username must be at least 3 characters long"),
  email: z.string().email("Invalid email address"),
  college: z.string().min(1, "College name is required"),
  gender: z.string().min(1, "Gender is required"),
  year: z.string().min(1, "Year is required"),
  branch: z.string().min(1, "Branch is required"),
  role: z.string().min(1, "Role is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const SetupProfile = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const roles = useSelector((state: RootState) => state.roles.roles);
  const { currentStep } = useSelector((state: RootState) => state.skills);
  const { loading } = useSelector((state: RootState) => state.users);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.name || "",
      username: user?.username || "",
      email: user?.email || "",
      college: "",
      gender: "",
      year: "",
      branch: "",
      role: "",
    },
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  // Update form values when user data changes
  useEffect(() => {
    if (user) {
      form.setValue("fullName", user.name || "");
      form.setValue("username", user.username || "");
      form.setValue("email", user.email || "");
    }
  }, [user, form]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user?.userId || !user?.name || !user?.username) {
      toast({
        variant: "destructive",
        description: "User information is incomplete",
      });
      return;
    }

    const { gender, college, year, branch, role, email } = data;

    // Validate that roles array exists and has data
    if (!roles || roles.length === 0) {
      toast({
        variant: "destructive",
        description: "Roles are not loaded. Please try again.",
      });
      return;
    }

    const selectedRole = roles.find((r: { _id: string }) => r._id === role);
    if (!selectedRole) {
      toast({
        variant: "destructive",
        description: "Please select a valid role",
      });
      return;
    }

    dispatch(updateUserRequest());
    try {
      const res = await UpdateUserData(
        user.userId,
        gender,
        college,
        year,
        branch
      );

      // Check if the API response is valid
      if (!res || !res.updatedUser) {
        throw new Error("Invalid response from server");
      }

      const { isProfileSetup } = res.updatedUser;
      console.log("Update response:", res);

      toast({
        description: "Profile updated successfully!",
        className: "bg-green-600 text-white font-semibold",
      });

      // Dispatch role selection
      await dispatch(selectRole({ userId: user.userId, roleId: role }));

      // Update user profile in Redux
      dispatch(
        updateUserProfile({
          UserId: user.userId,
          FullName: user.name,
          Gender: gender,
          Username: user.username,
          College: college,
          Year: year,
          Branch: branch,
          roleId: role,
          email: email,
        })
      );

      dispatch(updateIsProfileSetup(isProfileSetup));

      if (selectedRole?.roleName) {
        dispatch(updateUserRole({ roleName: selectedRole.roleName }));
        dispatch(nextStep());
        navigate("/dashboard/setup-skills");
      } else {
        throw new Error("Selected role name is undefined");
      }
    } catch (error) {
      console.error("Profile update error:", error);
      dispatch(updateUserFailure());

      // More specific error messages
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong while updating profile!";

      toast({
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Error state if user is not available
  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg text-red-600">
          User information not available
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md min-h-screen relative">
      <h1 className="text-3xl font-semibold mb-6">
        Let's Set-up your profile.
      </h1>

      <div className="max-w-4xl flex flex-row items-center justify-center mx-3 py-2">
        <StepProgress currentStep={currentStep} />
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mt-5 px-10 w-full pb-24" // Added padding bottom for button space
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              name="fullName"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md text-blue-500">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                      placeholder="Your Full Name"
                      {...field}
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
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md text-blue-500">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                      placeholder="Username"
                      {...field}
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
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-md text-blue-500">Email</FormLabel>
                  <FormControl>
                    <Input
                      className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                      placeholder="Your Email"
                      {...field}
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
                  <FormLabel className="text-md text-blue-500">
                    Gender
                  </FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full">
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
                  <FormLabel className="text-md text-blue-500">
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
                  <FormLabel className="text-md text-blue-500">Year</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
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
                  <FormLabel className="text-md text-blue-500">
                    Branch
                  </FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select branch" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CSE">
                          Computer Science Engineering
                        </SelectItem>
                        <SelectItem value="ECE">
                          Electronics & Communication Engineering
                        </SelectItem>
                        <SelectItem value="ME">
                          Mechanical Engineering
                        </SelectItem>
                        <SelectItem value="AI/DS">
                          Artificial Intelligence & Data Science
                        </SelectItem>
                        <SelectItem value="ENTC">
                          Electronics & Telecommunication
                        </SelectItem>
                        <SelectItem value="IT">
                          Information Technology
                        </SelectItem>
                        <SelectItem value="EE">
                          Electrical Engineering
                        </SelectItem>
                        <SelectItem value="CE">Civil Engineering</SelectItem>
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
                  <FormLabel className="text-md text-blue-500">Role</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {roles && roles.length > 0 ? (
                          roles.map((role) => (
                            <SelectItem key={role._id} value={role._id}>
                              {role.roleName}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="loadingroles" disabled>
                            Loading roles...
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end mt-8">
            <Button
              type="submit"
              className="bg-blue-500 text-white hover:bg-blue-600 hover:text-white px-8 py-2"
              disabled={loading}
            >
              {loading ? "Saving..." : "Next"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default SetupProfile;
