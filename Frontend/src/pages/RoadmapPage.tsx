import { fetchRoadmap, RoadmapStep } from "@/features/roadmap/roadmapSlice";
import { getLayoutedElements } from "@/helper/layoutGraph";
import EdgeComponent from "@/helper/TreeComponent/EdgeComponent";
import TopicComponent from "@/helper/TreeComponent/TopicComponent";
import { initialEdges, initialNodes } from "@/helper/Workflow.constant";
import { AppDispatch, RootState } from "@/store";
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const nodeTypes = {
  topics: TopicComponent,
};

const edgeTypes = {
  customEdge: EdgeComponent,
};

function buildNodes(roadmapSteps: RoadmapStep[]): Node[] {
  const sortedSteps = [...roadmapSteps].sort(
    (a, b) => a.step_order - b.step_order
  );

  return sortedSteps.map((step) => ({
    id: step._id,
    data: {
      label: `${step.step_name} (${step.skill_id.skillName})`,
      status: step.status,
    },
    position: { x: 0, y: 0 },
    type: "topics",
  }));
}

function buildEdges(roadmapSteps: RoadmapStep[]): Edge[] {
  const edges: Edge[] = [];
  const sortedSteps = [...roadmapSteps].sort(
    (a, b) => a.step_order - b.step_order
  );

  for (let i = 0; i < sortedSteps.length - 1; i++) {
    const current = sortedSteps[i];
    const next = sortedSteps[i + 1];
    edges.push({
      id: `edge-${current._id}-${next._id}`,
      source: current._id,
      target: next._id,
      type: "customEdge",
      animated: true,
      style: { stroke: "#333", strokeWidth: 2 },
    });
  }

  return edges;
}

const RoadmapPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    data: roadmapSteps,
    status,
    error,
  } = useSelector((state: RootState) => state.roadmap);

  const { userId, roleId } = useSelector((state: RootState) => state.users);

  console.log(roadmapSteps);

  useEffect(() => {
    dispatch(fetchRoadmap({ roleId: roleId, userId: userId }));
  }, [dispatch, roleId, userId]);

  const [nodes, setNodes, onNodeChange] = useNodesState([]);
  const [edges, setEdges, onEdgeChange] = useEdgesState([]);

  useEffect(() => {
    if (status === "succeeded" && roadmapSteps.length > 0) {
      const newNodes = buildNodes(roadmapSteps);
      const newEdges = buildEdges(roadmapSteps);

      const { nodes: layoutedNodes, edges: layoutedEdges } =
        getLayoutedElements(newNodes, newEdges, "TB");

      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [status, roadmapSteps]);

  // useEffect(() => {
  //   const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
  //     ,
  //     initialEdges,
  //     "TB"
  //   );

  //   setNodes(layoutedNodes);
  //   setEdges(layoutedEdges);
  // }, [setNodes, setEdges]);

  if (status === "loading") {
    return <div className="p-4">Loading...</div>;
  }

  if (status === "failed") {
    return <div className="p-4 text-red-500">Error: {error}</div>;
  }

  return (
    <div className=" w-full min-h-screen bg-gray-50">
      <div style={{ height: "100%", backgroundColor: "rgb(74, 74, 74)" }}>
        <ReactFlow
          nodesDraggable={false}
          nodes={nodes}
          onNodesChange={onNodeChange}
          edges={edges}
          onEdgesChange={onEdgeChange}
          fitView
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};

export default RoadmapPage;
