import {
  Room,
  createLocalTracks,
  RoomEvent,
  RemoteParticipant,
  RemoteTrackPublication,
  VideoPresets,
} from "livekit-client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import VideoTile from "./VideoTitle";

interface Props {
  sessionId: string;
  role: string;
}

const VideoCall: React.FC<Props> = ({ sessionId, role }) => {
  const room = useRef<Room | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const connect = async () => {
      try {
        const res = await axios.post("/api/meeting/getToken", {
          roomId: sessionId,
          participantName:
            role.toLowerCase() === "interviewer"
              ? "Interviewer"
              : "Interviewee",
        });

        const token = res.data.token;

        const localTracks = await createLocalTracks({
          video: VideoPresets.h720,
          audio: true,
        });

        const liveKitRoom = new Room();
        room.current = liveKitRoom;

        liveKitRoom.on(RoomEvent.TrackSubscribed, (track) => {
          if (track.kind === "video" && remoteVideoRef.current) {
            track.attach(remoteVideoRef.current);
          } else if (track.kind === "audio") {
            track.attach(); // Automatically attaches to a new audio element
          }
        });

        liveKitRoom.on(
          RoomEvent.ParticipantConnected,
          (participant: RemoteParticipant) => {
            for (const publication of participant.trackPublications.values()) {
              const track = publication.track;
              if (track) {
                if (track.kind === "video" && remoteVideoRef.current) {
                  track.attach(remoteVideoRef.current);
                } else if (track.kind === "audio") {
                  track.attach();
                }
              }
            }
          }
        );

        await liveKitRoom.connect(
          "wss://mockmate-ivq714ab.livekit.cloud",
          token
        );

        setConnected(true);

        for (const track of localTracks) {
          await liveKitRoom.localParticipant.publishTrack(track);
          if (track.kind === "video" && localVideoRef.current) {
            track.attach(localVideoRef.current);
          }
        }
      } catch (err) {
        console.error(err);
        setError("Could not connect to video call");
      }
    };

    connect();

    return () => {
      const disconnect = async () => {
        try {
          room.current?.removeAllListeners();
          await room.current?.disconnect();
        } catch (err) {
          console.error("Error during cleanup", err);
        }
      };
      disconnect();
    };
  }, [sessionId, role]);

  if (error) return <p className="text-red-600">{error}</p>;

  console.log(role);

  return (
    <div className="flex flex-row w-full">
      <VideoTile
        label={
          role.toLowerCase() === "interviewer" ? "Interviewee" : "Interviewer"
        }
        videoRef={remoteVideoRef}
      />
      {/* {role === "interviewee" && (
        <VideoTile label="You" videoRef={localVideoRef} />
      )} */}
    </div>
  );
};

export default VideoCall;
