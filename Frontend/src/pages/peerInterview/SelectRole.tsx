import { Button } from "@/components/ui/button";
import { addRole } from "@/features/peerInterview/interviewRequestsSlice";
import { useAppDispatch } from "@/store";
import { UserCircle2Icon } from "lucide-react";
import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

const SelectRole = () => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleClick = () => {
    if (role === "interviewer" || role === "interviewee") {
      dispatch(addRole({ role }));
    }
    navigate("/dashboard/peer-matching");
  };

  console.log(role)
  return (
    <div className="max-w-6xl  w-full h-auto mx-auto p-6">
      <Link
        to="/dashboard"
        className="text-blue-600 font-semibold mb-4 inline-block hover:underline"
      >
        &larr; Back to dashboard
      </Link>

      <h1 className="text-3xl font-bold mb-4">Peer to Peer Setup</h1>

      <div className=" bg-white w-full h-1/3 p-7 border-2 border-gray-200 rounded-xl mt-6">
        <h2 className="text-2xl font-semibold">Choose Your Role</h2>
        <p className="text-gray-500 mb-4">
          Select whether you want to be the interviewer or the interviewee
        </p>

        <div className="flex items-center justify-center  max-w-5xl h-1/2 ml-2 mr-2 flex-row gap-4">
          <Button
            className={`flex-1 flex-col h-full bg-white hover:bg-white  p-4   border-2 rounded-lg ${
              role === "interviewer" ? "border-black" : "border-gray-300"
            }`}
            onClick={() => setRole("interviewer")}
          >
            <span className="block text-black text-xl">
              <UserCircle2Icon />
            </span>
            <span className="block text-black font-medium"> Interviewer</span>
            <span className="text-sm text-gray-500">
              You'll ask question and evaluate responses
            </span>
          </Button>

          <Button
            className={`flex-1 flex-col h-full bg-white hover:bg-white p-4 border-2 rounded-lg ${
              role === "interviewee" ? "border-black" : "border-gray-300"
            }`}
            onClick={() => setRole("interviewee")}
          >
            <span className="block text-black text-xl">
              <UserCircle2Icon />
            </span>
            <span className="block font-medium text-black">Interviewee</span>
            <span className="text-sm text-gray-500">
              You'll answer questions and receive feedback
            </span>
          </Button>
        </div>
      </div>

      <Button
        onClick={handleClick}
        className="bg-blue-600 hover:bg-gray-100 hover:text-blue-600 text-white px-4 py-2 mt-6 w-full rounded-md"
      >
        Continue
      </Button>
    </div>
  );
};

export default SelectRole;
