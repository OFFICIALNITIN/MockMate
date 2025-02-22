import { Handle, NodeProps, Position } from "@xyflow/react";
import React from "react";

const TopicComponent = ({ data: { label } }: NodeProps<{ label: string }>) => {
  return (
    <div className="max-w-xl h-[60px] flex flex-row">
      <div className="w-full h-full flex flex-col items-center justify-center bg-blue-500 m-5 p-5 rounded-lg">
        <p className="text-white">{label}</p>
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
