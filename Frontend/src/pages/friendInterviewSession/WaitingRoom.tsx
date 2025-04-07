// WaitingRoom.tsx
import { Button } from "@/components/ui/button";
import { UserCircle2 } from "lucide-react";
import Peer from "peerjs";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

const WaitingRoom = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("sessionId");
  const peerId = searchParams.get("peerId");
  const role = searchParams.get("role");

  const [peer, setPeer] = useState<Peer | null>(null);
  const [isFriendJoined, setIsFriendJoined] = useState(false);
  const [connectionEstablished, setConnectionEstablished] = useState(false);

  useEffect(() => {
    if (!sessionId || !peerId) {
      navigate("/dashboard/setup-friendInterview");
      return;
    }

    const newPeer = new Peer(role === "interviewer" ? peerId : "", {
      host: "localhost",
      port: 5000,
      path: "/peerjs",
      secure: false,
      config: {
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      },
    });
    setPeer(newPeer);

    newPeer.on("open", (id) => {
      console.log("PeerJs started on:", id);

      if (role === "interviewee") {
        const conn = newPeer.connect(peerId!);
        conn.on("open", () => {
          console.log("Connected to interviewer");
          setIsFriendJoined(true);
          setConnectionEstablished(true);
        });

        conn.on("error", (err) => {
          console.error("Connection error:", err);
        });
      }
    });

    newPeer.on("connection", (conn) => {
      console.log("Received connection from:", conn.peer);
      setIsFriendJoined(true);
      setConnectionEstablished(true);
    });

    return () => {
      newPeer.destroy();
    };
  }, [sessionId, peerId, role, navigate]);

  const handleStartInterview = () => {
    navigate(`/dashboard/interview/${sessionId}?peerId=${peerId}&role=${role}`);
  };

  return (
    <div className="max-w-6xl mx-auto w-full p-6">
      <Link
        to="/dashboard"
        className="text-blue-600 font-semibold mb-4 inline-block hover:underline"
      >
        &larr; Back to Dashboard
      </Link>

      <div className="bg-white w-full p-8 border-2 border-gray-200 rounded-xl mb-6 text-center">
        <h2 className="text-xl font-semibold mb-2">
          Waiting for Friend to Join
        </h2>
        <p className="text-gray-500 mb-6">
          Your friend will appear here once they join the interview
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
            <UserCircle2 className="w-16 h-16 text-gray-500" />
          </div>
          <p className="text-gray-600">
            {isFriendJoined
              ? "Participant joined!"
              : "Waiting for participant..."}
          </p>
          {!isFriendJoined && (
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-400" />
            </div>
          )}
        </div>
      </div>

      <div className="bg-white w-full p-8 border-2 border-gray-200 rounded-xl">
        <h2 className="text-lg font-semibold mb-4">Interview Details</h2>
        <div>
          <p className="font-semibold">Your Role:</p>
          <p>{role === "interviewer" ? "Interviewer" : "Interviewee"}</p>
        </div>
        <div>
          <p className="font-semibold">Session ID:</p>
          <p>{sessionId}</p>
        </div>
        <div>
          <p className="font-semibold">Your Peer ID:</p>
          <p>{peerId}</p>
        </div>

        <Button
          className="bg-green-500 text-white p-2 mt-6"
          disabled={!connectionEstablished}
          onClick={handleStartInterview}
        >
          Start Interview
        </Button>
      </div>
    </div>
  );
};

export default WaitingRoom;
