import { Edge, Node } from "@xyflow/react";

export const initialNodes: Node[] = [
  {
    id: "1",
    data: { label: "Arrays & Hashing" },
    position: { x: 0, y: 0 },
    type: "topics",
  },
  {
    id: "2",
    data: { label: "Two Pointers" },
    position: { x: 100, y: 100 },
    type: "topics",
  },
  {
    id: "3",
    data: { label: "Stack" },
    position: { x: 100, y: 100 },
    type: "topics",
  },
];

export const initialEdges: Edge[] = [
  {
    id: "1-2",
    source: "1",
    sourceHandle: "myHandle",
    target: "2",
    type: "customEdge",
    animated: true,
  },
  {
    id: "1-3",
    source: "1",
    sourceHandle: "myHandle",
    target: "3",
    type: "customEdge",
    animated: true,
  },
];
