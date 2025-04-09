// hooks/useLiveKitRoom.ts
import {
  Room,
  RoomEvent,
  Track,
  createLocalTracks,
  RemoteParticipant,
} from "livekit-client";
import { useEffect, useRef, useState } from "react";

export const useLiveKitRoom = (
  url: string,
  token: string,
  videoRef: React.RefObject<HTMLVideoElement>
) => {
  const roomRef = useRef<Room | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const connect = async () => {
      const room = new Room();

      try {
        const localTracks = await createLocalTracks({
          video: true,
          audio: true,
        });
        await room.connect(url, token);
        setIsConnected(true);

        room.localParticipant.publishTrack(localTracks[0]);
        room.localParticipant.publishTrack(localTracks[1]);

        // Attach local video
        if (videoRef.current && localTracks[0].kind === "video") {
          localTracks[0].attach(videoRef.current);
        }

        room.on(
          RoomEvent.TrackSubscribed,
          (track: Track, pub, participant: RemoteParticipant) => {
            if (track.kind === "video" && videoRef.current) {
              track.attach(videoRef.current);
            }
          }
        );

        roomRef.current = room;
      } catch (err) {
        setError((err as Error).message);
        console.error("LiveKit error:", err);
      }
    };

    connect();

    return () => {
      roomRef.current?.disconnect();
      setIsConnected(false);
    };
  }, [url, token, videoRef]);

  return { isConnected, error };
};
