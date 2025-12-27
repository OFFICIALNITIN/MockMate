import { signup, verifyOtpAndRegister } from "@/features/auth/authAPI";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, TriangleAlert, User } from "lucide-react";
import { OTPInput } from "../otp/OTPInput";
import { Button } from "../ui/button";
import { RootState } from "@/store";
import { AxiosError, AxiosResponse } from "axios";
import { useState } from "react";
import * as z from "zod";
import {
  signupFailure,
  signupRequest,
  signupSuccess,
  verifyOtpFailure,
  verifyOtpRequest,
  verifyOtpSuccess,
} from "@/features/auth/authSlice";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface ErrorResponse {
  error: string;
}

const signUpSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/\d/, "Password must contain at least one number"),
});

type SignUpFormData = z.infer<typeof signUpSchema>;

const SignUp = () => {
  const [formData, setFormData] = useState<SignUpFormData | null>(null);
  const [otp, setOtp] = useState("");
  const { otpSent, loading } = useSelector((state: RootState) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormData) => {
    console.log("SignUp onSubmit called with data:", data);
    setFormData(data);
    dispatch(signupRequest());
    try {
      console.log("Calling signup API...");
      await signup(data.email, data.username, data.password);
      console.log("Signup successful");
      dispatch(signupSuccess());
      toast({
        description: `OTP sent successfully on ${data.email}`,
        className: "bg-green-600 text-white font-semibold",
      });
    } catch (error) {
      console.error("Signup failed:", error);
      const axiosError = error as AxiosError<ErrorResponse>;
      const errorMessage =
        (axiosError.response?.data?.error as string) || "Signup failed";
      dispatch(signupFailure(errorMessage));
      toast({
        variant: "destructive",
        description: errorMessage,
      });
    }
  };

  const handleOTPComplete = async (completedOTP: string) => {
    setOtp(completedOTP);
    if (!formData) return null;
    const { username, email, password, name } = formData;
    dispatch(verifyOtpRequest());
    try {
      const response = await verifyOtpAndRegister(
        email,
        completedOTP,
        username,
        name,
        password
      );

      const userId = response.newUser?._id;
      const Username = response.newUser?.username;
      const Email = response.newUser?.email;
      const Name = response.newUser?.name;
      dispatch(verifyOtpSuccess({ userId, Username, Email, Name }));
      toast({
        description: "user registered successfully",
      });
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      const errorMessage =
        axiosError.response?.data?.error || "An unknown error occurred";
      dispatch(verifyOtpFailure(errorMessage));
      toast({
        variant: "destructive",
        description: "Error verifying OTP",
      });
      console.error("Error verifying OTP:", error);
    }
  };

  return (
    <section className="bg-gray-100 flex flex-row h-screen items-center justify-center   ">
      {!otpSent ? (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex  w-[70%] h-[598px] overflow-hidden rounded-3xl  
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
              Sign Up
            </motion.h1>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-10 flex flex-col justify-center items-center "
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="relative w-[300px] h-auto flex flex-col items-start  mb-5"
              >
                <span className="absolute left-2 top-1/4 -translate-y-1/2">
                  <User />
                </span>
                <input
                  {...register("username")}
                  type="text"
                  placeholder="Username"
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
                className="relative w-[300px] h-auto flex flex-col items-start  mb-5"
              >
                <span className="absolute left-2 top-1/3 -translate-y-1/2">
                  <User />
                </span>
                <input
                  {...register("name")}
                  type="text"
                  placeholder="Full Name"
                  className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black transition-all hover:bg-opacity-70 focus:bg-opacity-70
                "
                />
                <div className="h-5">
                  {errors.name && (
                    <p className="text-red-500 flex flex-row items-center gap-2 text-sm p-1">
                      <TriangleAlert className="w-4" />
                      {errors.name.message}
                    </p>
                  )}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="relative w-[300px] h-auto flex flex-col items-start  mb-5"
              >
                <span className="absolute left-2 top-1/3 -translate-y-1/2">
                  <Mail />
                </span>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="E-mail"
                  className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black transition-all hover:bg-opacity-70 focus:bg-opacity-70
                "
                />
                <div className="h-5">
                  {errors.email && (
                    <p className="text-red-500 flex flex-row items-center gap-2 text-sm p-1">
                      <TriangleAlert className="w-4" />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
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
                    <p className="text-red-500 flex flex-row items-center gap-2 w-[200px] text-sm p-1">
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
                <Button type="submit" disabled={loading} variant="login">
                  {loading ? "Sending OTP..." : "Sign up"}
                </Button>
              </motion.div>
            </form>
            <div className="mt-6 w-full flex items-center justify-center">
              <span className="h-[1px] w-1/4 bg-gray-300"></span>
              <span className="px-2 text-sm text-gray-500">or</span>
              <span className="h-px w-1/4 bg-gray-300"></span>
            </div>
            <p className="mt-4 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-blue-500 hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
          <div className=" w-1/2 flex items-center  ">
            <img
              src="Frame.png"
              alt="MockMate"
              className="w-[520px] h-[596px]"
            />
          </div>
        </motion.div>
      ) : (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Enter OTP</CardTitle>
              <CardDescription>
                Please enter the 6-digit code sent to your device
              </CardDescription>
            </CardHeader>
            <CardContent>
              <OTPInput length={6} onComplete={handleOTPComplete} />
              {otp && (
                <p className="mt-4 text-sm text-green-600">
                  OTP entered: {otp}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
};

export default SignUp;
