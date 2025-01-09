import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  signupFailure,
  signupRequest,
  signupSuccess,
  verifyOtpFailure,
  verifyOtpRequest,
  verifyOtpSuccess,
} from "@/features/auth/authSlice";
import { signup, verifyOtpAndRegister } from "@/features/auth/authAPI";
import { AxiosError } from "axios";
import { RootState } from "@/store";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OTPInput } from "../otp/OTPInput";

interface ErrorResponse {
  message: string;
}

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const { otpSent, loading, error } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignUp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dispatch(signupRequest());
    try {
      await signup(email);
      dispatch(signupSuccess());
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      const errorMessage =
        (axiosError.response?.data?.message as string) || "Signup failed";
      dispatch(signupFailure(errorMessage));
    }
  };

  const handleOTPComplete = async (completedOTP: string) => {
    setOtp(completedOTP);
    dispatch(verifyOtpRequest());
    try {
      const response = await verifyOtpAndRegister(
        email,
        completedOTP,
        username,
        name,
        password
      );
      dispatch(verifyOtpSuccess({ username, email }));
      navigate("/login");
      console.log("OTP verified and user registered", response);
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      const errorMessage =
        axiosError.response?.data?.message || "An unknown error occurred";
      dispatch(verifyOtpFailure(errorMessage));
      console.error("Error verifying OTP:", error);
    }
  };

  return (
    <section className="bg-gray-100 flex h-screen justify-center items-center  ">
      {!otpSent ? (
        <div
          className="flex mt-[10%] w-[85%] h-[475px]   max-w-4xl overflow-hidden rounded-3xl  
        border-[#699FF1]"
        >
          {/* left Panel */}
          <div
            className="w-1/2  flex flex-col rounded-3xl items-center justify-center bg-white p-10
          border-2 border-[#699FF1]
          "
          >
            <h1 className="text-3xl font-semibold text-black ">Sign Up</h1>
            <form className="mt-10 flex flex-col justify-center items-center ">
              <div className="relative  mb-5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <User />
                </span>
                <input
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  placeholder="Username"
                  className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black 
                "
                />
              </div>
              <div className="relative  mb-5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <User />
                </span>
                <input
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Full Name"
                  className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black 
                "
                />
              </div>
              <div className="relative  mb-5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Mail />
                </span>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="E-mail"
                  className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black 
                "
                />
              </div>
              <div className="relative  mb-10">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock />
                </span>
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="password"
                  className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black 
                "
                />
              </div>
              <div className="w-[248px] flex flex-row items-center justify-center">
                <Button
                  onSubmit={handleSignUp}
                  disabled={loading}
                  variant="login"
                >
                  {loading ? "Sending OTP..." : "Sign up"}
                </Button>
              </div>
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
              className="w-[450px] h-[480px]"
            />
          </div>
        </div>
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
              <OTPInput onComplete={handleOTPComplete} />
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
