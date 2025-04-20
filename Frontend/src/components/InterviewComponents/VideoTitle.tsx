import React from "react";
import { MicOff, VideoOff } from "lucide-react";

interface VideoTileProps {
  label: string;
  videoRef: React.RefObject<HTMLVideoElement>;
  videoOff?: boolean;
  audioOff?: boolean;
}

const VideoTile: React.FC<VideoTileProps> = ({ label, videoRef, videoOff, audioOff }) => (
  <div className="relative bg-black aspect-video rounded-xl flex items-center justify-center">
    {!videoOff ? (
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full rounded-xl object-cover"
      />
    ) : (
      <div className="text-white text-sm">Camera Off</div>
    )}

    <div className="absolute top-3 left-3 text-white/80 text-sm">{label}</div>

    {audioOff && (
      <div className="absolute bottom-3 right-3 text-white bg-black/50 p-1 rounded-full">
        <MicOff className="h-4 w-4" />
      </div>
    )}

    {videoOff && (
      <div className="absolute bottom-3 right-3 text-white bg-black/50 p-1 rounded-full">
        <VideoOff className="h-4 w-4" />
      </div>
    )}
  </div>
);

export default VideoTile;
