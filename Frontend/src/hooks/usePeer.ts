// usePeer.ts
import Peer from "peerjs";
import { useEffect, useRef, useState } from "react";

const usePeer = (userId?: string) => {
  const [peerId, setPeerId] = useState<string | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const peerRef = useRef<Peer | null>(null);
  const currentCall = useRef<Peer.MediaConnection | null>(null);
  const activeStreams = useRef<MediaStream[]>([]);

  useEffect(() => {
    const peer = new Peer(userId ?? "", {
      host: "localhost",
      port: 5000,
      path: "/peerjs",
      secure: false,
      config: {
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:global.stun.twilio.com:3478" },
        ],
      },
    });

    const handleMediaError = (error: Error) => {
      console.error("Media error:", error);
      if (error.name === "NotReadableError") {
        alert("Camera/mic occupied! Close other apps/tabs and refresh.");
      }
    };

    peer.on("open", (id) => {
      setPeerId(userId || id);
    });

    peer.on("call", async (call) => {
      try {
        let stream = localStream;

        if (!stream) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true,
          });
          activeStreams.current.push(stream);
          setLocalStream(stream);
        }

        call.answer(stream);
        currentCall.current = call;

        call.on("stream", (remoteStream) => {
          setRemoteStream(remoteStream);
        });

        call.on("close", () => {
          setRemoteStream(null);
        });

        call.on("error", handleMediaError);
      } catch (error) {
        if (error instanceof Error) {
          handleMediaError(error);
        } else {
          console.error("Unknown error occurred:", error);
        }
      }
    });

    peerRef.current = peer;

    return () => {
      peer.destroy();
      currentCall.current?.close();
      activeStreams.current.forEach((stream) => {
        stream.getTracks().forEach((track) => track.stop());
      });
      activeStreams.current = [];
      setLocalStream(null);
      setRemoteStream(null);
    };
  }, [userId]);

  const callUser = async (remotePeerId: string) => {
    if (!peerRef.current) {
      console.error("Peer connection not initialized");
      return;
    }

    try {
      let stream = localStream;

      if (!stream) {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        activeStreams.current.push(stream);
        setLocalStream(stream);
      }

      const call = peerRef.current.call(remotePeerId, stream);
      currentCall.current = call;

      call.on("stream", (remoteStream) => {
        setRemoteStream(remoteStream);
      });

      call.on("close", () => {
        setRemoteStream(null);
      });

      call.on("error", (error) => {
        console.error("Call failed:", error);
      });
    } catch (error) {
      console.error("Call initialization error:", error);
    }
  };

  return { peerId, remoteStream, localStream, callUser };
};

export default usePeer;
