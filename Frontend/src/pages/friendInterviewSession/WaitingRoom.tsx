import { Button } from "@/components/ui/button";
import { fetchAIQuestions, addSkill } from "@/features/interview/interviewAI";
import { RootState, useAppDispatch } from "@/store";
import axios from "axios";
import {
  createLocalTracks,
  Room,
  RoomEvent,
  LocalTrack,
} from "livekit-client";

import { UserCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

const WaitingRoom = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("sessionId");
  const role = searchParams.get("role");
  const skillId = searchParams.get("skillId");
  const room = useRef<Room | null>(null);
  const [friendJoined, setFriendJoined] = useState(false);
  const dispatch = useAppDispatch();
  const myVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const localTracks = useRef<LocalTrack[]>([]);
  const { userId } = useSelector((state: RootState) => state.users);

  const participantName =
    useRef<string>(
      localStorage.getItem("participantName") ||
        `${role}_${crypto.randomUUID().slice(0, 8)}`
    ).current;

  useEffect(() => {
    localStorage.setItem("participantName", participantName);
  }, [participantName]);

  useEffect(() => {
    if (role === "interviewer") {
      if (!userId || !skillId) throw new Error("user and skill required.");
      dispatch(
        fetchAIQuestions({
          userId: userId,
          skillId: skillId,
          interviewType: "friend",
        })
      );
    }
  }, [userId, skillId, dispatch, role]);

  // // Setup LiveKit – currently disabled via toggle
  // useEffect(() => {
  //   const enableLiveKit = false; // 👈 Set this to true to enable LiveKit

  //   if (!enableLiveKit) return;

  //   const startLiveKit = async () => {
  //     if (!sessionId || !role || !participantName) {
  //       navigate("/dashboard/setup-friendInterview");
  //       return;
  //     }

  //     try {
  //       const res = await axios.post("/api/meeting/getToken", {
  //         roomId: sessionId,
  //         participantName,
  //       });

  //       const token = res.data.token;
  //       const liveKitRoom = new Room();

  //       liveKitRoom.on(RoomEvent.Disconnected, (reason) => {
  //         console.warn("🔌 Disconnected from LiveKit room", reason);
  //       });

  //       liveKitRoom.on(
  //         RoomEvent.TrackSubscribed,
  //         (track, publication, participant) => {
  //           if (track.kind === "video" && remoteVideoRef.current) {
  //             track.attach(remoteVideoRef.current);
  //             setFriendJoined(true);
  //           }
  //         }
  //       );

  //       liveKitRoom.on(RoomEvent.DataReceived, (payload, participant) => {
  //         const data = JSON.parse(new TextDecoder().decode(payload));
  //         if (data.type === "skill" && role === "interviewer") {
  //           const receivedSkillId = data.skillId;
  //           if (receivedSkillId && userId) {
  //             dispatch(addSkill({ skillId: receivedSkillId }));
  //             dispatch(
  //               fetchAIQuestions({
  //                 userId: userId,
  //                 skillId: receivedSkillId,
  //                 interviewType: "friend",
  //               })
  //             );
  //           }
  //         }
  //       });

  //       await liveKitRoom.connect(
  //         "wss://mockmate-ivq714ab.livekit.cloud",
  //         token
  //       );
  //       room.current = liveKitRoom;

  //       const tracks = await createLocalTracks({ video: true, audio: true });
  //       localTracks.current = tracks;

  //       tracks.forEach((track) => {
  //         liveKitRoom.localParticipant.publishTrack(track);
  //         if (track.kind === "video" && myVideoRef.current) {
  //           track.attach(myVideoRef.current);
  //         }
  //       });
  //     } catch (error) {
  //       console.error("LiveKit connection error:", error);
  //     }
  //   };

  //   startLiveKit();

  //   return () => {
  //     localTracks.current.forEach((track) => {
  //       track.stop();
  //       track.detach();
  //     });
  //     room.current?.disconnect();
  //   };
  // }, [sessionId, role, participantName, navigate, dispatch, userId]);

  // useEffect(() => {
  //   if (role === "interviewee" && skillId && room.current) {
  //     const payload = {
  //       type: "skill",
  //       skillId,
  //     };

  //     const encoder = new TextEncoder();
  //     const data = encoder.encode(JSON.stringify(payload));
  //     room.current.localParticipant.publishData(data, { reliable: true });
  //   }
  // }, [skillId, role]);

  const handleStartInterview = () => {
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
