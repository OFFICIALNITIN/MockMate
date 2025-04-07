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
      console.log("Peer connection opened with ID:", id);
      setPeerId(userId || id);
    });

    peer.on("call", async (call) => {
      try {
        let stream = localStream;

        if (!stream) {
          console.log("Acquiring media devices");
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true,
          });
          activeStreams.current.push(stream);
          setLocalStream(stream);
        }

        console.log("Answering call from:", call.peer);
        call.answer(stream);
        currentCall.current = call;

        call.on("stream", (remoteStream) => {
          console.log("Received remote media stream");
          setRemoteStream(remoteStream);
        });

        call.on("close", () => {
          console.log("Call closed");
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
      console.log("Cleaning up peer resources");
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
        console.log("Initializing media devices for call");
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        activeStreams.current.push(stream);
        setLocalStream(stream);
      }

      console.log("Initiating call to:", remotePeerId);
      const call = peerRef.current.call(remotePeerId, stream);
      currentCall.current = call;

      call.on("stream", (remoteStream) => {
        console.log("Received response stream");
        setRemoteStream(remoteStream);
      });

      call.on("close", () => {
        console.log("Call closed by remote");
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
