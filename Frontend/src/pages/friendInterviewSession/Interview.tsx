import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import usePeer from "@/hooks/usePeer";

const Interview = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role");
  const peerId = searchParams.get("peerId");
  const sessionId = searchParams.get("sessionId");
  const [connectionState, setConnectionState] = useState({
    localReady: false,
    remoteConnected: false,
    error: "",
  });

  const { remoteStream, localStream, callUser } = usePeer(
    role === "interviewer" ? peerId! : undefined
  );

  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const updateVideoElement = (
      ref: React.RefObject<HTMLVideoElement>,
      stream: MediaStream | null
    ) => {
      if (ref.current && stream) {
        ref.current.srcObject = stream;
        ref.current.play().catch((error) => {
          console.error("Video playback error:", error);
          setConnectionState((prev) => ({
            ...prev,
            error: "Failed to start video playback",
          }));
        });
      }
    };

    updateVideoElement(localVideoRef, localStream);
    updateVideoElement(remoteVideoRef, remoteStream);

    setConnectionState((prev) => ({
      ...prev,
      localReady: !!localStream,
      remoteConnected: !!remoteStream,
    }));
  }, [localStream, remoteStream]);

  useEffect(() => {
    if (role === "interviewee" && peerId) {
      console.log("Interviewee initiating call to interviewer:", peerId);
      callUser(peerId);
    }
  }, [role, peerId, callUser]);

  useEffect(() => {
    return () => {
      console.log("Component cleanup - stopping media tracks");
      localStream?.getTracks().forEach((track) => track.stop());
      remoteStream?.getTracks().forEach((track) => track.stop());
    };
  }, [localStream, remoteStream]);

  const getStatusMessage = () => {
    if (connectionState.error) return connectionState.error;
    if (!connectionState.localReady) return "Initializing your camera...";
    if (!connectionState.remoteConnected) {
      return role === "interviewer"
        ? "Waiting for interviewee to connect..."
        : "Connecting to interviewer...";
    }
    return "Connection established";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="p-4 bg-gray-100 rounded-lg">
        <h2 className="text-xl font-semibold text-gray-800">
          Session: {sessionId}
        </h2>
        <p className="mt-2 text-lg font-medium text-blue-600">
          Status: {getStatusMessage()}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Remote Video Stream */}
        <div className="relative bg-black rounded-xl aspect-video">
          <div className="absolute top-3 left-3 text-white/80">
            {role === "interviewer" ? "Interviewee" : "Interviewer"}
          </div>
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full rounded-xl"
          />
          {!connectionState.remoteConnected && (
            <div className="absolute inset-0 flex items-center justify-center text-white bg-black/50 rounded-xl">
              Waiting for connection...
            </div>
          )}
        </div>

        {/* Local Video Stream */}
        <div className="relative bg-black rounded-xl aspect-video">
          <div className="absolute top-3 left-3 text-white/80">Your Camera</div>
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full rounded-xl"
          />
          {!connectionState.localReady && (
            <div className="absolute inset-0 flex items-center justify-center text-white bg-black/50 rounded-xl">
              Camera initializing...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Interview;
