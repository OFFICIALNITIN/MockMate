import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  createLocalTracks,
  RemoteParticipant,
  Room,
  RoomEvent,
  Track,
  LocalTrack,
} from "livekit-client";

import { UserCircle2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

const WaitingRoom = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("sessionId");
  const participantName = searchParams.get("participantName");
  const role = searchParams.get("role");
  const room = useRef<Room | null>(null);

  const [friendJoined, setFriendJoined] = useState(false);

  const myVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const localTracks = useRef<LocalTrack[]>([]);

  useEffect(() => {
    const startLiveKit = async () => {
      if (!sessionId || !role || !participantName) {
        navigate("/dashboard/setup-friendInterview");
        return;
      }

      try {
        const res = await axios.post("/api/meeting/getToken", {
          roomId: sessionId,
          participantName,
        });

        const token = res.data.token;
        const liveKitRoom = new Room();

        liveKitRoom.on(
          RoomEvent.TrackSubscribed,
          (track, publication, participant) => {
            if (track.kind === "video" && remoteVideoRef.current) {
              track.attach(remoteVideoRef.current);
              setFriendJoined(true);
            }
          }
        );

        await liveKitRoom.connect(
          "wss://mockmate-ivq714ab.livekit.cloud",
          token
        );
        room.current = liveKitRoom;

        // 🛠 Fix for device-in-use error
        const tracks = await createLocalTracks({ video: true, audio: true });
        localTracks.current = tracks;

        tracks.forEach((track) => {
          liveKitRoom.localParticipant.publishTrack(track);
          if (track.kind === "video" && myVideoRef.current) {
            track.attach(myVideoRef.current);
          }
        });
      } catch (error) {
        console.error("LiveKit connection error:", error);
      }
    };

    startLiveKit();

    return () => {
      // Cleanup tracks manually to free camera/mic
      localTracks.current.forEach((track) => {
        track.stop();
        track.detach();
      });

      room.current?.disconnect();
    };
  }, [sessionId, role, participantName, navigate]);

  const handleStartInterview = () => {
    // Disconnect & stop tracks to release device before switching pages
    localTracks.current.forEach((track) => {
      track.stop();
      track.detach();
    });
    room.current?.disconnect();
    navigate(
      `/dashboard/interview?sessionId=${sessionId}&role=${role}&participantName=${participantName}`
    );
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
            {friendJoined
              ? "Participant joined!"
              : "Waiting for participant..."}
          </p>
          {!friendJoined && (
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

        <Button
          className="bg-green-500 text-white p-2 mt-6"
          disabled={!friendJoined}
          onClick={handleStartInterview}
        >
          Start Interview
        </Button>
      </div>

      <div className="flex justify-center gap-6 mt-6">
        <div>
          <h3 className="text-center mb-2">You</h3>
          <video
            ref={myVideoRef}
            className="rounded-lg border"
            width="300"
            autoPlay
            muted
            playsInline
          />
        </div>
        <div>
          <h3 className="text-center mb-2">Friend</h3>
          <video
            ref={remoteVideoRef}
            className="rounded-lg border"
            width="300"
            autoPlay
            playsInline
          />
        </div>
      </div>
    </div>
  );
};

export default WaitingRoom;
