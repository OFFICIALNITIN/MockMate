import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { LiveKitRoom, useTracks, VideoTrack } from "@livekit/components-react";
import "@livekit/components-styles";
import { Button } from "@/components/ui/button";
import { Track } from "livekit-client";
import { useState } from "react";
import { Mic, Send } from "lucide-react";
import { Input } from "@/components/ui/input";

const AIinterview = () => {
  const { token, roomId } = useSelector((state: RootState) => state.interview);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'll be your AI interviewer today. What position are you interviewing for?",
      time: "09:48 PM",
      sender: "AI",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([
      ...messages,
      {
        text: input,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "You",
      },
    ]);
  };

  if (!token || !roomId) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-gray-100">
      {/* Navbar */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <Button className="bg-blue-600 text-white hover:bg-white hover:text-blue-600">
          &larr; Exit Interview
        </Button>
        <div className="text-lg font-semibold">AI Interview Session</div>
        <div></div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 p-6 gap-6">
        {/* Left Panel: Video + Interview Tips */}
        <div className="flex flex-col w-[400px]">
          {/* Video Section */}
          <div className="h-[400px] bg-black rounded-lg overflow-hidden flex items-center justify-center">
            <LiveKitRoom
              serverUrl="wss://mockmate-ivq714ab.livekit.cloud"
              token={token}
              connect={true}
              video={true}
              audio={true}
            >
              <SelfView />
            </LiveKitRoom>
          </div>

          {/* Interview Tips Below Video */}
          <div className="bg-gray-200 p-4 rounded-lg shadow-md mt-4">
            <h3 className="text-md font-semibold">Interview Tips</h3>
            <ul className="text-sm text-black space-y-2 mt-2">
              <li>✅ Speak clearly and at a moderate pace</li>
              <li>✅ Use the STAR method for behavioral questions</li>
              <li>✅ Maintain eye contact with the camera</li>
              <li>✅ Take a moment to think before answering</li>
            </ul>
          </div>
        </div>

        {/* Right Panel: Chat Messages */}
        <div className="flex-1 flex flex-col bg-white p-4 rounded-lg shadow-md overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "AI" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-xs p-3 rounded-lg text-sm ${
                    msg.sender === "AI"
                      ? "bg-gray-200 text-black"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  {msg.text}
                  <div
                    className={`text-xs text-gray-500 mt-1 ${
                      msg.sender === "AI" ? "text-gray-600" : "text-white"
                    }`}
                  >
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-4 flex items-center gap-2">
            <Button>
              <Mic />
            </Button>
            <Input
              type="text"
              className="flex-1 p-2 border rounded-lg"
              placeholder="Type your response..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button onClick={handleSend}>
              <Send />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Self Camera Component
const SelfView = () => {
  const tracks = useTracks([Track.Source.Camera]);

  return (
    <div className="relative w-full h-full flex justify-center items-center">
      {tracks.map((track) => (
        <VideoTrack key={track.sid} trackRef={track} />
      ))}
      <span className="absolute bottom-2 right-2 text-sm text-white bg-black px-2 py-1 rounded">
        You (Candidate)
      </span>
      {tracks.length === 0 && <p className="text-white">No Camera Detected</p>}
    </div>
  );
};

export default AIinterview;
