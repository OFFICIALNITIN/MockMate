import { Progress } from "@/components/ui/progress";
import { Handle, NodeProps, Position } from "@xyflow/react";
import React from "react";

const TopicComponent = ({ data: { label, progress } }: NodeProps<{ label: string }>) => {
  return (
    <div className="max-w-xl h-auto flex flex-row">
      <div className="w-full h-full flex flex-col items-center justify-center bg-blue-500 m-5 p-5 rounded-lg">
        <p className="text-white mb-2">{label}</p>
        <Progress value={progress} className="h-2" />
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ visibility: "hidden", marginBottom: "15%" }}
        id="myHandle"
      />
      <Handle
        type="target"
        position={Position.Top}
        style={{ visibility: "hidden", marginTop: "12%" }}
        id="myHandle"
      />
    </div>
  );
};

export default TopicComponent;
