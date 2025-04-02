import React from "react";
import {
  MeetingProvider,
  useMeeting,
  useParticipant,
} from "@videosdk.live/react-sdk";
import dotenv from "dotenv";

dotenv.config();

const SECRET_KEY = process.env.VIDEO_SECRET_KEY;

const VideoComponent = ({ participantId }: { participantId: string }) => {
  const { webcamStream } = useParticipant(participantId);
};

const AIinterview = () => {
  return (
    <div className="flex flex-col h-screen p-4 bg-gray-100">
      <div className="text-lg font-semibold mb-4">AI Interview Session</div>
      <div className="flex flex-grow gap-4">
        {/* Left panel for video feed */}
        <div className="w-1/3 bg-black rounded-lg flex items-center justify-center text-white"></div>
      </div>
    </div>
  );
};

export default AIinterview;
