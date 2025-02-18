import { EdgeProps, getBezierPath } from "@xyflow/react";
import React from "react";
import { BezierEdge } from "reactflow";

const EdgeComponent = (props: EdgeProps) => {
  return (
    <>
      <BezierEdge {...props} />
    </>
  );
};

export default EdgeComponent;
