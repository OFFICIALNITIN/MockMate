import {
  Room,
  Track,
  createLocalTracks,
  RoomEvent,
  RemoteParticipant,
} from "livekit-client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const Interview = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const role = searchParams.get("role");
  const participantName = searchParams.get("participantName");

  const room = useRef<Room | null>(null);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const connectToRoom = async () => {
      console.log(sessionId);
      try {
        const res = await axios.post("/api/meeting/getToken", {
          roomId: sessionId,
          participantName,
        });

        console.log(res);

        const token = res.data.token;
        const liveKitRoom = new Room();

        room.current = liveKitRoom;

        // Subscribe to remote video
        liveKitRoom.on(
          RoomEvent.TrackSubscribed,
          (track, publication, participant) => {
            if (track.kind === "video" && remoteVideoRef.current) {
              track.attach(remoteVideoRef.current);
            }
          }
        );

        await liveKitRoom.connect(
          "wss://mockmate-ivq714ab.livekit.cloud",
          token
        );
        setConnected(true);

        const localTracks = await createLocalTracks({
          audio: true,
          video: true,
        });
        localTracks.forEach((track) => {
          liveKitRoom.localParticipant.publishTrack(track);
          if (track.kind === "video" && localVideoRef.current) {
            track.attach(localVideoRef.current);
          }
        });
      } catch (err) {
        console.error("Failed to connect to LiveKit:", err);
        setError("Could not connect to video call");
      }
    };

    connectToRoom();

    return () => {
      room.current?.disconnect();
    };
  }, [sessionId, participantName]);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-xl font-bold">
        Interview - Session: {sessionId} ({role})
      </h2>
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid grid-cols-2 gap-6">
        <div className="relative bg-black aspect-video rounded-xl">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full rounded-xl"
          />
          <div className="absolute top-3 left-3 text-white/80">
            {role === "interviewer" ? "Interviewee" : "Interviewer"}
          </div>
        </div>

        <div className="relative bg-black aspect-video rounded-xl">
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full rounded-xl"
          />
          <div className="absolute top-3 left-3 text-white/80">You</div>
        </div>
      </div>
    </div>
  );
};

export default Interview;
