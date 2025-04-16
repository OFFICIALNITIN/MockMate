import IntervieweePanel from "@/components/InterviewComponents/IntervieweePanel";
import InterviewerPanel from "@/components/InterviewComponents/InterviewerPanel";
import InterviewHeader from "@/components/InterviewComponents/InterviewHeader";

import VideoCall from "@/components/InterviewComponents/VideoCall";
import { Progress } from "@/components/ui/progress";

import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const Interview = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";
  const role = searchParams.get("role") || "";
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  console.log(sessionId);

  const progress = 50;

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6">
        <div className="mb-6">
          <InterviewHeader sessionId={sessionId} role={role} />
          <div className="mt-4">
            <Progress value={progress} className="h-2 w-full" />
            <div className="flex justify-between mt-1 text-sm text-gray-500">
              <span>Question 1 of 10</span>
              <span>Time remaining: 25:30</span>
            </div>
          </div>
        </div>
      </div>
      {role === "interviewer" ? (
        <>
          <InterviewerPanel sessionId={sessionId} role={role} />
        </>
      ) : (
        <>
          <IntervieweePanel sessionId={sessionId} role={role} />
        </>
      )}
    </div>
  );
};

export default Interview;
{
  /* <InterviewHeader sessionId={sessionId} role={role} />
        <VideoCall
          sessionId={sessionId}
          participantName={participantName}
          role={role}
        /> */
}
