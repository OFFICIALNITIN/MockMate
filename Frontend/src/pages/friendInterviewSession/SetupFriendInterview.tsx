import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addSkill } from "@/features/interview/interviewAI";
import { getUserSkills } from "@/features/user/userAPI";
import { RootState, useAppDispatch } from "@/store";
import { Check, Copy, UserCircle, UserCircle2Icon } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

const SetupFriendInterview = () => {
  const [role, setRole] = useState<"interviewer" | "interviewee" | null>(null);
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [userSkills, setUserSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [friendLink, setFriendLink] = useState("");
  const { username , userId} = useSelector((state: RootState) => state.users);
  const navigate = useNavigate();
  const dispatch = useAppDispatch()

  const handleGenerateLink = () => {
    const sessionId = uuidv4();
    const link = `${window.location.origin}/dashboard/interview?sessionId=${sessionId}&skillId=${selectedSkill}&role=interviewer`;
    setInviteLink(link);
  };

  const handleCopy = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  console.log(role);
  const handleJoinInterview = () => {
    if (!role) return alert("Please select a role!");

    if (role === "interviewer") {
      // extract sessionId and peerId from pasted link
      const url = new URL(friendLink);
      const sessionId = url.searchParams.get("sessionId");
      const skillId  = url.searchParams.get("skillId");

      console.log(username);

      if (!sessionId || !skillId) {
        return alert("Invalid invite link!");
      }

      navigate(
        `/dashboard/waiting-room?sessionId=${sessionId}&skillId=${skillId}&role=interviewer&participantName=${encodeURIComponent(
          "interviewer"
        )}`
      );
    } else {
      // interviewee: already generated sessionId and peerId
      console.log(username);
      if (!inviteLink) {
        return alert("Please generate an invite link!");
      }

      const url = new URL(inviteLink);
      const sessionId = url.searchParams.get("sessionId");
      const skillId  = url.searchParams.get("skillId");
      // gets the ID after /interview/

      navigate(
        `/dashboard/waiting-room?sessionId=${sessionId}&skillId=${skillId}&role=interviewee&participantName=${encodeURIComponent(
          "interviewee"
        )}`
      );
    }
  };

  useEffect(() => {
    const fetch = async () => {
      if (!userId) return;
      try {
        const res = await getUserSkills(userId);
        setUserSkills(res.skills);;
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    };
    
    if(role === "interviewee"){

      fetch();
    }
  }, [userId,role]);

  console.log(selectedSkill)

  const handleAddSkill = (value: string) => {
    setSelectedSkill(value);
    dispatch(addSkill({ skillId: value }));
  };

  return (
    <div className="max-w-6xl  w-full h-auto mx-auto p-6">
      <Link
        to="/dashboard"
        className="text-blue-600 font-semibold mb-4 inline-block hover:underline"
      >
        &larr; Back to dashboard
      </Link>

      <h1 className="text-3xl font-bold mb-4">Friend Interview</h1>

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
              <UserCircle />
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
      {role == "interviewee" && (
        <div className=" bg-white w-full h-auto p-7 border-2 border-gray-200 rounded-xl mt-6">
          <h2 className="text-2xl font-semibold">Interview Details</h2>
          <p className="text-gray-500 mb-5">
            Select skill for the interview
          </p>


          <div className="mb-4">
            <Label className="block font-medium mb-1">Select skill</Label>
          </div>
          <Select
            onValueChange={handleAddSkill}
            value={selectedSkill || "Select skill"}
          >
            <SelectTrigger className="w-full border p-2 rounded-md">
              <SelectValue placeholder="Select Skill" />
            </SelectTrigger>
            {userSkills.map((skill) => (
              <SelectContent>
                <SelectItem value={skill?.skillId}>{skill?.skillName}</SelectItem>
              </SelectContent>
            ))}
          </Select>
        </div>
      )}

      <div className="bg-white w-full h-auto p-7 border-2 border-gray-200 rounded-xl mt-6">
        <h2 className="text-lg font-semibold">Invite a Friend</h2>
        <p className="text-gray-500 mb-4">
          Either generate an invite link or paste one received from a friend.
        </p>
        {role == "interviewee" && (
          <>
            <Button
              onClick={handleGenerateLink}
              className="bg-black w-full  text-white px-4 py-2 rounded-md"
            >
              Generate Invite Link
            </Button>
            {inviteLink && (
              <div className="mt-4 w-full flex flex-1">
                <Input
                  type="text"
                  value={inviteLink}
                  readOnly
                  className="border p-2  rounded-md"
                />
                <Button
                  onClick={handleCopy}
                  className="bg-gray-500 text-white px-4 py-2 ml-2 rounded-md"
                >
                  {copied ? <Check /> : <Copy />}
                </Button>
              </div>
            )}
          </>
        )}

        {role === "interviewer" && (
          <>
            <Label className="block font-medium mb-1">Paste Invite Link</Label>
            <Input
              type="text"
              placeholder="Paste invite link here"
              value={friendLink}
              onChange={(e) => setFriendLink(e.target.value)}
              className="mb-4"
            />
          </>
        )}

        <Button
          onClick={handleJoinInterview}
          className="bg-blue-600 hover:bg-gray-100 hover:text-blue-600 text-white px-4 py-2 mt-6 w-full rounded-md"
        >
          Continue to waiting room
        </Button>
      </div>
    </div>
  );
};

export default SetupFriendInterview;
