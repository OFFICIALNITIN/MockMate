import {
  Room,
  createLocalTracks,
  RoomEvent,
  RemoteParticipant,
  RemoteTrack,
  RemoteTrackPublication,
  LocalAudioTrack,
  LocalVideoTrack,
  VideoPresets,
} from "livekit-client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import VideoTile from "./VideoTitle";

interface Props {
  sessionId: string;
  role: string;
  onRoomReady?: (room: Room) => void;
  videoEnabled: boolean;
  audioEnabled: boolean;
}

const VideoCall: React.FC<Props> = ({
  sessionId,
  role,
  onRoomReady,
  videoEnabled,
  audioEnabled,
}) => {
  const room = useRef<Room | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const audioTrackRef = useRef<LocalAudioTrack | null>(null);
  const videoTrackRef = useRef<LocalVideoTrack | null>(null);
  const remoteAudioTrackRef = useRef<RemoteTrack | null>(null);
  const eventHandlersSet = useRef(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const updateTracks = async () => {
      if (!room.current) return;
      const localParticipant = room.current.localParticipant;

      // Video Toggle
      if (!videoEnabled && videoTrackRef.current) {
        localParticipant.unpublishTrack(videoTrackRef.current);
        videoTrackRef.current.stop();
        videoTrackRef.current.detach();
        videoTrackRef.current = null;
      } else if (videoEnabled && !videoTrackRef.current) {
        const [videoTrack] = await createLocalTracks({
          video: VideoPresets.h720,
          audio: false,
        });
        const video = videoTrack as LocalVideoTrack;
        await localParticipant.publishTrack(video);
        videoTrackRef.current = video;
        if (localVideoRef.current) {
          video.attach(localVideoRef.current);
        }
      }

      // Audio Toggle
      if (!audioEnabled && audioTrackRef.current) {
        localParticipant.unpublishTrack(audioTrackRef.current);
        audioTrackRef.current.stop();
        audioTrackRef.current = null;
      } else if (audioEnabled && !audioTrackRef.current) {
        const [audioTrack] = await createLocalTracks({
          video: false,
          audio: true,
        });
        const audio = audioTrack as LocalAudioTrack;
        await localParticipant.publishTrack(audio);
        audioTrackRef.current = audio;

        // Optional: Attach to audio context/output manually if needed
        const audioElement = new Audio();
        audioElement.srcObject = new MediaStream([audio.mediaStreamTrack]);
        audioElement.play().catch((err) => console.error("Audio play error", err));
      }
    };

    updateTracks();
  }, [videoEnabled, audioEnabled]);

  useEffect(() => {
    const connect = async () => {
      try {
        const res = await axios.post("/api/meeting/getToken", {
          roomId: sessionId,
          participantName:
            role.toLowerCase() === "interviewer" ? "Interviewer" : "Interviewee",
        });

        const token = res.data.token;

        const initialTracks = await createLocalTracks({
          video: videoEnabled ? VideoPresets.h720 : false,
          audio: audioEnabled,
        });

        const liveKitRoom = new Room();
        room.current = liveKitRoom;

        if (!eventHandlersSet.current) {
          liveKitRoom.on(RoomEvent.TrackSubscribed, (track: RemoteTrack, publication: RemoteTrackPublication, participant: RemoteParticipant) => {
            if (track.kind === "video" && remoteVideoRef.current) {
              track.attach(remoteVideoRef.current);
            } else if (track.kind === "audio") {
              remoteAudioTrackRef.current = track;
              // Automatically play audio
              const audio = new Audio();
              audio.srcObject = new MediaStream([track.mediaStreamTrack]);
              audio.play().catch((err) => console.error("Remote audio play error", err));
            }
          });

          liveKitRoom.on(RoomEvent.ParticipantConnected, (participant: RemoteParticipant) => {
            const publications = participant.getTrackPublications();
            publications.forEach((publication) => {
              const track = publication.track as RemoteTrack;

              if (track?.kind === "video" && remoteVideoRef.current) {
                track.attach(remoteVideoRef.current);
              } else if (track?.kind === "audio") {
                remoteAudioTrackRef.current = track;
                const audio = new Audio();
                audio.srcObject = new MediaStream([track.mediaStreamTrack]);
                audio.play().catch((err) => console.error("Remote audio play error", err));
              }
            });
          });

          eventHandlersSet.current = true;
        }

        await liveKitRoom.connect("wss://mockmate-ivq714ab.livekit.cloud", token);
        onRoomReady?.(liveKitRoom);

        for (const track of initialTracks) {
          await liveKitRoom.localParticipant.publishTrack(track);

          if (track.kind === "video") {
            videoTrackRef.current = track as LocalVideoTrack;
            if (localVideoRef.current) {
              track.attach(localVideoRef.current);
            }
          }

          if (track.kind === "audio") {
            audioTrackRef.current = track as LocalAudioTrack;

            const audioElement = new Audio();
            audioElement.srcObject = new MediaStream([track.mediaStreamTrack]);
            audioElement.play().catch((err) => console.error("Local audio play error", err));
          }
        }
      } catch (err) {
        console.error("Connection error:", err);
        setError("Could not connect to video call");
      }
    };

    connect();

    return () => {
      const disconnect = async () => {
        try {
          if (videoTrackRef.current) {
            videoTrackRef.current.detach();
            room.current?.localParticipant.unpublishTrack(videoTrackRef.current);
            videoTrackRef.current.stop();
            videoTrackRef.current = null;
          }

          if (audioTrackRef.current) {
            room.current?.localParticipant.unpublishTrack(audioTrackRef.current);
            audioTrackRef.current.stop();
            audioTrackRef.current = null;
          }

          remoteAudioTrackRef.current = null;

          room.current?.removeAllListeners();
          await room.current?.disconnect();
          room.current = null;
          eventHandlersSet.current = false;
        } catch (err) {
          console.error("Error during cleanup", err);
        }
      };

      disconnect();
    };
  }, [sessionId, role]);

  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="flex flex-col w-full">
      <VideoTile
        label={role.toLowerCase() === "interviewer" ? "Interviewee" : "Interviewer"}
        videoRef={remoteVideoRef}
      />
      <VideoTile label="You" videoRef={localVideoRef} />
    </div>
  );
};

export default VideoCall;
