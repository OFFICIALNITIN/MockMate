import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Lock, Mail, User } from "lucide-react";

const SignUp = () => {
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
          <h1 className="text-3xl font-semibold text-black ">Create account</h1>
          <form className="mt-10 flex flex-col justify-center items-center ">
            <div className="relative  mb-5">
              <span className="absolute left-3 top-1/2 -translate-y-1/2">
                <User />
              </span>
              <input
                type="text"
                placeholder="Name"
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
                type="password"
                placeholder="password"
                className="w-[248px] h-[29px] rounded-xl border-2 border-[#4A97FD] bg-[#85BCFC] bg-opacity-[50%] pl-10 py-4 
                shadow-sm focus:outline-none 
                text-black placeholder:text-black 
                "
              />
            </div>
            <div className="w-[248px] flex flex-row items-center justify-center">
              <Button variant="login">Create account</Button>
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
          <img src="Frame.png" alt="MockMate" className="w-[450px] h-[480px]" />
        </div>
      </div>
    </section>
  );
};

export default SignUp;
