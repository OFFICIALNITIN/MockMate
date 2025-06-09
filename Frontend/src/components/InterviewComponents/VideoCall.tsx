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
  const [isConnected, setIsConnected] = useState(false);

  // Separate effect for handling track updates after room is connected
  useEffect(() => {
    const updateTracks = async () => {
      if (!room.current || !isConnected) return;

      const localParticipant = room.current.localParticipant;

      try {
        // Video Toggle
        if (!videoEnabled && videoTrackRef.current) {
          await localParticipant.unpublishTrack(videoTrackRef.current);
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
          await localParticipant.unpublishTrack(audioTrackRef.current);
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
        }
      } catch (err) {
        console.error("Error updating tracks:", err);
      }
    };

    updateTracks();
  }, [videoEnabled, audioEnabled, isConnected]);

  // Main connection effect
  useEffect(() => {
    let isMounted = true;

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

        // Create initial tracks
        const initialTracks = await createLocalTracks({
          video: videoEnabled ? VideoPresets.h720 : false,
          audio: audioEnabled,
        });

        if (!isMounted) return; // Component unmounted during async operation

        const liveKitRoom = new Room();
        room.current = liveKitRoom;

        // Set up event handlers BEFORE connecting
        if (!eventHandlersSet.current) {
          // Handle track subscriptions (when remote participant shares video/audio)
          liveKitRoom.on(
            RoomEvent.TrackSubscribed,
            (
              track: RemoteTrack,
              publication: RemoteTrackPublication,
              participant: RemoteParticipant
            ) => {
              console.log(
                `Track subscribed: ${track.kind} from ${participant.identity}`
              );

              if (track.kind === "video" && remoteVideoRef.current) {
                track.attach(remoteVideoRef.current);
              } else if (track.kind === "audio") {
                remoteAudioTrackRef.current = track;
                // Create audio element for remote audio
                const audio = new Audio();
                audio.srcObject = new MediaStream([track.mediaStreamTrack]);
                audio
                  .play()
                  .catch((err) =>
                    console.error("Remote audio play error", err)
                  );
              }
            }
          );

          // Handle when remote participant connects
          liveKitRoom.on(
            RoomEvent.ParticipantConnected,
            (participant: RemoteParticipant) => {
              console.log(`Participant connected: ${participant.identity}`);

              // Check for existing tracks that might already be published
              setTimeout(() => {
                participant.trackPublications.forEach((publication) => {
                  if (publication.track) {
                    const track = publication.track as RemoteTrack;

                    if (track.kind === "video" && remoteVideoRef.current) {
                      track.attach(remoteVideoRef.current);
                    } else if (track.kind === "audio") {
                      remoteAudioTrackRef.current = track;
                      const audio = new Audio();
                      audio.srcObject = new MediaStream([
                        track.mediaStreamTrack,
                      ]);
                      audio
                        .play()
                        .catch((err) =>
                          console.error("Remote audio play error", err)
                        );
                    }
                  }
                });
              }, 100); // Small delay to ensure tracks are ready
            }
          );

          // Handle track unsubscriptions
          liveKitRoom.on(
            RoomEvent.TrackUnsubscribed,
            (
              track: RemoteTrack,
              publication: RemoteTrackPublication,
              participant: RemoteParticipant
            ) => {
              console.log(
                `Track unsubscribed: ${track.kind} from ${participant.identity}`
              );
              if (track.kind === "video" && remoteVideoRef.current) {
                track.detach(remoteVideoRef.current);
              }
            }
          );

          // Handle participant disconnections
          liveKitRoom.on(
            RoomEvent.ParticipantDisconnected,
            (participant: RemoteParticipant) => {
              console.log(`Participant disconnected: ${participant.identity}`);
            }
          );

          // Handle connection state changes
          liveKitRoom.on(RoomEvent.Connected, () => {
            console.log("Room connected successfully");
            setIsConnected(true);
          });

          liveKitRoom.on(RoomEvent.Disconnected, () => {
            console.log("Room disconnected");
            setIsConnected(false);
          });

          eventHandlersSet.current = true;
        }

        // Connect to room
        await liveKitRoom.connect(
          "wss://mockmate-ivq714ab.livekit.cloud",
          token
        );

        if (!isMounted) return;

        // Publish initial tracks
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
            // Note: Don't play local audio to avoid feedback
          }
        }

        onRoomReady?.(liveKitRoom);

        // Check for existing participants and their tracks
        setTimeout(() => {
          liveKitRoom.remoteParticipants.forEach((participant) => {
            console.log(
              `Checking existing participant: ${participant.identity}`
            );
            participant.trackPublications.forEach((publication) => {
              if (publication.isSubscribed && publication.track) {
                const track = publication.track as RemoteTrack;

                if (track.kind === "video" && remoteVideoRef.current) {
                  track.attach(remoteVideoRef.current);
                } else if (track.kind === "audio") {
                  remoteAudioTrackRef.current = track;
                  const audio = new Audio();
                  audio.srcObject = new MediaStream([track.mediaStreamTrack]);
                  audio
                    .play()
                    .catch((err) =>
                      console.error("Remote audio play error", err)
                    );
                }
              }
            });
          });
        }, 500); // Give more time for track synchronization
      } catch (err) {
        console.error("Connection error:", err);
        if (isMounted) {
          setError("Could not connect to video call");
        }
      }
    };

    connect();

    // Cleanup function
    return () => {
      isMounted = false;

      const disconnect = async () => {
        try {
          if (videoTrackRef.current) {
            videoTrackRef.current.detach();
            if (room.current) {
              await room.current.localParticipant.unpublishTrack(
                videoTrackRef.current
              );
            }
            videoTrackRef.current.stop();
            videoTrackRef.current = null;
          }

          if (audioTrackRef.current) {
            if (room.current) {
              await room.current.localParticipant.unpublishTrack(
                audioTrackRef.current
              );
            }
            audioTrackRef.current.stop();
            audioTrackRef.current = null;
          }

          remoteAudioTrackRef.current = null;

          if (room.current) {
            room.current.removeAllListeners();
            await room.current.disconnect();
            room.current = null;
          }

          eventHandlersSet.current = false;
          setIsConnected(false);
        } catch (err) {
          console.error("Error during cleanup", err);
        }
      };

      disconnect();
    };
  }, [sessionId, role]); // Remove videoEnabled and audioEnabled from dependency array

  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="flex flex-col w-full">
      <VideoTile
        label={
          role.toLowerCase() === "interviewer" ? "Interviewee" : "Interviewer"
        }
        videoRef={remoteVideoRef}
      />
      <VideoTile label="You" videoRef={localVideoRef} />
    </div>
  );
};

export default VideoCall;
