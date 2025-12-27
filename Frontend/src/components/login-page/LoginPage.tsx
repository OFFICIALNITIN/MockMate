import { Lock, TriangleAlert, User } from "lucide-react";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  loginFailure,
  loginRequest,
  loginSuccess,
} from "@/features/auth/authSlice";
import { signin } from "@/features/auth/authAPI";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { AxiosError } from "axios";
import {
  updateIsProfileSetup,
  updateUserSuccess,
} from "@/features/user/userSlice";
import { motion } from "framer-motion";

const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

interface ErrorResponse {
  error: string;
}

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onsubmit = async (data: LoginFormValues) => {
    const { username, password } = data;
    dispatch(loginRequest());
    try {
      const response = await signin(username, password);

      const token = response?.data?.token;
      const email = response?.data?.user?.email;
      const name = response?.data?.user?.name;
      const role = response?.data?.user?.role?.roleName || null;
      const userId = response?.data?.user?._id;
      const isProfileSetup = response?.data?.user?.isProfileSetup;

      dispatch(loginSuccess({ username, name, token, email, userId }));
      dispatch(updateIsProfileSetup({ isProfileSetup }));
      if (isProfileSetup) {
        dispatch(
          updateUserSuccess({
            UserId: response?.data?.user?._id,
            Username: response?.data?.user?.username,
            Email: response?.data?.user?.email,
            FullName: response?.data?.user?.name,
            Gender: response?.data?.user?.gender,
            College: response?.data?.user?.college,
            Year: response?.data?.user?.year,
            Branch: response?.data?.user?.branch,
            RoleName: response?.data?.user?.role?.roleName,
            RoleId: response?.data?.user?.role?._id,
            Skills: response?.data?.user?.skills,
            SkillCount: response?.data?.user?.skillCount,
            ProfileImage: response?.data?.user?.profileImage,
          })
        );
      }

      toast({
        description: "LoggedIn Successfully 🎉",
        className: "bg-green-600 text-white font-semibold",
      });
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      const errorMessage =
        axiosError.response?.data?.error || "An unknown error occurred";
      dispatch(loginFailure());
      toast({
        variant: "destructive",
        description: errorMessage,
      });
    }
  };
  return (
    <section className="bg-gray-100 flex h-screen justify-center items-center  ">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex  w-[85%] h-[475px]   max-w-4xl overflow-hidden rounded-3xl  
      border-[#699FF1] bg-white shadow-xl"
      >
        {/* left Panel */}
        <div
          className="w-1/2  flex flex-col rounded-3xl items-center justify-center bg-white p-10
        border-2 border-[#699FF1]
        "
        >
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-semibold text-black "
          >
            Welcome back 👋
          </motion.h1>
          <form
            onSubmit={handleSubmit(onsubmit)}
            className="mt-10 flex flex-col justify-center items-center "
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative w-[300px] h-auto flex flex-col items-start  mb-5"
            >
              <span className="absolute left-3 top-1/3 -translate-y-1/2">
                <User />
              </span>
              <input
                {...register("username")}
                type="text"
                placeholder="username"
                className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black transition-all hover:bg-opacity-70 focus:bg-opacity-70
                "
              />
              <div className="h-5">
                {errors.username && (
                  <p className="text-red-500 flex flex-row items-center gap-2 text-sm p-1">
                    <TriangleAlert className="w-4" />
                    {errors.username.message}
                  </p>
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative w-[300px] h-auto flex flex-col items-start  mb-10"
            >
              <span className="absolute left-3 top-1/3 -translate-y-1/2">
                <Lock />
              </span>
              <input
                {...register("password")}
                type="password"
                placeholder="password"
                className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black transition-all hover:bg-opacity-70 focus:bg-opacity-70
                "
              />
              <div className="h-5">
                {errors.password && (
                  <p className="text-red-500 flex flex-row items-center gap-2 text-sm p-1">
                    <TriangleAlert className="w-4" />
                    {errors.password.message}
                  </p>
                )}
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-[248px] flex flex-row items-center justify-center"
            >
              <Button type="submit" variant="login">
                Login
              </Button>
            </motion.div>
          </form>
          <div className="mt-6 w-full flex items-center justify-center">
            <span className="h-[1px] w-1/4 bg-gray-300"></span>
            <span className="px-2 text-sm text-gray-500">or</span>
            <span className="h-px w-1/4 bg-gray-300"></span>
          </div>
          <p className="mt-4 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/sign-up"
              className="font-medium text-blue-500 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
        <div className=" w-1/2 flex items-center  ">
          <img src="Frame.png" alt="MockMate" className="w-[450px] h-[480px]" />
        </div>
      </motion.div>
    </section>
  );
};

export default LoginPage;
