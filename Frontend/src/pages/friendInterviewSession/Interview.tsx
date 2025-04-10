import {
  Room,
  createLocalTracks,
  RoomEvent,
  VideoPresets,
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
      try {
        const res = await axios.post("/api/meeting/getToken", {
          roomId: sessionId,
          participantName,
        });

        const token = res.data.token;

        // Get local media first before connecting
        const localTracks = await createLocalTracks({
          video: VideoPresets.h720,
          audio: true,
        });

        const liveKitRoom = new Room();
        room.current = liveKitRoom;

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

        // Publish local tracks
        for (const track of localTracks) {
          await liveKitRoom.localParticipant.publishTrack(track);
          if (track.kind === "video" && localVideoRef.current) {
            track.attach(localVideoRef.current);
          }
        }
      } catch (err) {
        console.error("Failed to connect to LiveKit:", err);
        setError("Could not connect to video call");
      }
    };

    connectToRoom();

    return () => {
      const currentRoom = room.current;
      if (currentRoom) {
        currentRoom.removeAllListeners();
        currentRoom.disconnect();
      }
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
