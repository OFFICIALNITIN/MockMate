import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchToken } from "@/features/interview/interviewSlice";
import { getUserSkills } from "@/features/user/userAPI";
import { AppDispatch, RootState } from "@/store";
import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const AISetup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [skill, setSkill] = useState([]);
  const [userSkills, setUserSkills] = useState([]);

  const { userId } = useSelector((state: RootState) => state.users);
  console.log(userId);

  const handleStartInterview = async () => {
    const action = await dispatch(fetchToken(`room-${Date.now()}`));
    console.log(action);
    if (fetchToken.fulfilled.match(action)) {
      navigate(`/dashboard/ai-interview?skillId=${skill}`);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        if (!userId) return;
        const res = await getUserSkills(userId);
        setUserSkills(res.skills);
      } catch (error) {
        console.error(error);
        throw new Error("Can't fetch user skills");
      }
    };

    fetch();
  }, [userId]);

  console.log(userSkills);

  return (
    <div className="max-w-6xl w-full mx-auto p-6">
      <Link
        to="/dashboard"
        className="text-blue-600 font-semibold mb-4 inline-block hover:underline"
      >
        &larr; Back to dashboard
      </Link>
      <h1 className="text-3xl font-bold mb-10">AI Interview Setup</h1>

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">How it works</h2>
        <p className="text-gray-600">
          In this AI interview, you'll see yourself on video while the AI asks
          you questions. You can respond using your voice or by typing. The AI
          will adapt questions based on your responses.
        </p>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Before you start</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>Find a quiet place with good lighting</li>
          <li>Test your camera and microphone</li>
          <li>Have your resume or notes ready for reference</li>
          <li>Allow browser permissions for camera and microphone</li>
        </ul>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Select Skill</h2>
        <Select onValueChange={setSkill} value={skill}>
          <SelectTrigger className="w-full border p-2 rounded-md mb-5">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {userSkills.map((skill) => (
              <SelectItem key={skill?.skillId} value={skill.skillId}>
                {skill.skillName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <button
        onClick={handleStartInterview}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Start AI Interview
      </button>
    </div>
  );
};

export default AISetup;
