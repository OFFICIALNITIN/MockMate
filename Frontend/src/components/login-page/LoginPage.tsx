import { Lock, User } from "lucide-react";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  loginFailure,
  loginRequest,
  loginSuccess,
} from "@/features/auth/authSlice";
import { signin } from "@/features/auth/authAPI";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dispatch(loginRequest());
    try {
      const response = await signin(username, password);
      const token = response?.data?.token;
      const email = response?.data?.user?.email;
      dispatch(loginSuccess({ username, token, email }));
      navigate("/");
      console.log(response.data.message);
    } catch (error) {
      dispatch(loginFailure());
      console.log(error);
    }
  };
  return (
    <section className="bg-gray-100 flex h-screen justify-center items-center  ">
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
          <h1 className="text-3xl font-semibold text-black ">
            Welcome back 👋
          </h1>
          <form
            onSubmit={handleLogin}
            className="mt-10 flex flex-col justify-center items-center "
          >
            <div className="relative  mb-5">
              <span className="absolute left-3 top-1/2 -translate-y-1/2">
                <User />
              </span>
              <input
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                placeholder="username"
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
              <Button type="submit" variant="login">
                Login
              </Button>
            </div>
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
      </div>
    </section>
  );
};

export default LoginPage;
