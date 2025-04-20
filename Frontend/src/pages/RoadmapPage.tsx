import Loading from "@/components/loading/Loading";
import Resources from "@/components/roadmap-resources/Resources";
import { fetchRoadmap, RoadmapStep } from "@/features/roadmap/roadmapSlice";
import { getLayoutedElements } from "@/helper/layoutGraph";
import EdgeComponent from "@/helper/TreeComponent/EdgeComponent";
import TopicComponent from "@/helper/TreeComponent/TopicComponent";
import { AppDispatch, RootState } from "@/store";
import { motion, AnimatePresence } from "framer-motion";

import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useState } from "react";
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

  console.log(sortedSteps)

  return sortedSteps.map((step) => ({
    id: step._id,
    data: {
      label: `${step.step_name} (${step.skill_id.skillName})`,
      topics: step.topics,
      status: step.status,
      step_description: step.step_description,
      role_id: step.role_id,
      skill_id: step.skill_id._id,
      progress: step.progress,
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
  const [selectedNode, setSelectedNode] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const {
    data: roadmapSteps,
    status,
    error,
    
  } = useSelector((state: RootState) => state.roadmap);

  const { userId, roleId } = useSelector((state: RootState) => state.users);

  console.log(roadmapSteps);

  const handleNodeClick = (node: LearningNode) => {
    console.log(node)
    setSelectedNode(node);
    setSidebarOpen(true);
  };

  useEffect(() => {
    dispatch(fetchRoadmap({ roleId: roleId, userId: userId }));
  }, [dispatch, roleId, userId]);

  const [nodes, setNodes, onNodeChange] = useNodesState([]);
  const [edges, setEdges, onEdgeChange] = useEdgesState([]);

  useEffect(() => {
    if (status === "succeeded" && roadmapSteps.length > 0) {
      const newNodes = buildNodes(roadmapSteps);
      const newEdges = buildEdges(roadmapSteps);

      console.log(newNodes)

      const { nodes: layoutedNodes, edges: layoutedEdges } =
        getLayoutedElements(newNodes, newEdges, "TB");

      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [status, roadmapSteps]);

  if (status === "loading") {
    return (
      <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md">
        <Loading />
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md text-red-500">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="w-full mx-auto  bg-blue-50 rounded-md shadow-md overflow-hidden">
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
          onNodeClick={(event, node) => handleNodeClick(node)}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      {sidebarOpen && selectedNode && (
        <AnimatePresence>
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute top-0 right-0 h-full w-80 bg-gray-800 shadow-xl border-l border-gray-700 overflow-auto"
          >
            <Resources
              selectedNode={selectedNode}
              setSidebarOpen={setSidebarOpen}
            />
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default RoadmapPage;
