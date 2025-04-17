import React from "react";

interface VideoTileProps {
  label: string;
  videoRef: React.RefObject<HTMLVideoElement>;
}

const VideoTile: React.FC<VideoTileProps> = ({ label, videoRef }) => (
  <div className="relative bg-black aspect-video rounded-xl">
    <video
      ref={videoRef}
      autoPlay
      playsInline
      className="w-full h-full rounded-xl"
    />
    <div className="absolute top-3 left-3 text-white/80">{label}</div>
  </div>
);

export default VideoTile;
