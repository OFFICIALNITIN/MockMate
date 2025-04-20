import IntervieweePanel from "@/components/InterviewComponents/IntervieweePanel";
import InterviewerPanel from "@/components/InterviewComponents/InterviewerPanel";
import InterviewHeader from "@/components/InterviewComponents/InterviewHeader";

import { useSearchParams } from "react-router-dom";

const Interview = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";
  const role = searchParams.get("role") || "";



 

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6">
        <div className="mb-6">
          <InterviewHeader sessionId={sessionId} role={role} />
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
