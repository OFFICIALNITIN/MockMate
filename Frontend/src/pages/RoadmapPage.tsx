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
  NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

// Define the LearningNode interface
interface LearningNode extends Node {
  data: {
    label: string;
    topics: any[];
    status: string;
    step_description: string;
    role_id: string;
    skill_id: string;
    progress: number;
  };
}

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

  console.log(sortedSteps);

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
  const [selectedNode, setSelectedNode] = useState<LearningNode | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const {
    data: roadmapSteps,
    status,
    error,
  } = useSelector((state: RootState) => state.roadmap);

  const { userId, roleId } = useSelector((state: RootState) => state.users);

  console.log(roadmapSteps);

  // Check for mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNodeClick: NodeMouseHandler = useCallback((event, node) => {
    console.log(node);
    setSelectedNode(node as LearningNode);
    setSidebarOpen(true);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSidebarOpen(false);
    setSelectedNode(null);
  }, []);

  useEffect(() => {
    if (roleId && userId) {
      dispatch(fetchRoadmap({ roleId, userId }));
    }
  }, [dispatch, roleId, userId]);

  const [nodes, setNodes, onNodeChange] = useNodesState([]);
  const [edges, setEdges, onEdgeChange] = useEdgesState([]);

  useEffect(() => {
    if (status === "succeeded" && roadmapSteps.length > 0) {
      const newNodes = buildNodes(roadmapSteps);
      const newEdges = buildEdges(roadmapSteps);

      console.log(newNodes);

      const { nodes: layoutedNodes, edges: layoutedEdges } =
        getLayoutedElements(newNodes, newEdges, "TB");

      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [status, roadmapSteps, setNodes, setEdges]);

  if (status === "loading") {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-blue-50">
        <div className="w-full max-w-md mx-auto p-8 bg-white rounded-md shadow-md">
          <Loading />
        </div>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-blue-50">
        <div className="w-full max-w-md mx-auto p-8 bg-white rounded-md shadow-md text-red-500 text-center">
          <h2 className="text-xl font-semibold mb-2">Error Loading Roadmap</h2>
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-blue-50 overflow-hidden">
      {/* Main ReactFlow Container */}
      <div
        className="w-full h-full"
        style={{ backgroundColor: "rgb(74, 74, 74)" }}
      >
        <ReactFlow
          nodesDraggable={false}
          nodes={nodes}
          onNodesChange={onNodeChange}
          edges={edges}
          onEdgesChange={onEdgeChange}
          fitView
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodeClick={handleNodeClick}
          minZoom={0.1}
          maxZoom={2}
          defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        >
          <Background />
          <Controls
            position={isMobile ? "bottom-left" : "bottom-right"}
            showInteractive={false}
          />
        </ReactFlow>
      </div>

      {/* Responsive Sidebar/Modal */}
      <AnimatePresence>
        {sidebarOpen && selectedNode && (
          <>
            {/* Mobile Overlay */}
            {isMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                onClick={handleCloseSidebar}
              />
            )}

            {/* Sidebar/Modal Content */}
            <motion.div
              initial={isMobile ? { y: "100%" } : { x: 300, opacity: 0 }}
              animate={isMobile ? { y: 0 } : { x: 0, opacity: 1 }}
              exit={isMobile ? { y: "100%" } : { x: 300, opacity: 0 }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 300,
                duration: 0.3,
              }}
              className={`
                fixed z-50 bg-gray-800 shadow-xl border-gray-700 overflow-auto
                ${
                  isMobile
                    ? "bottom-0 left-0 right-0 h-3/4 max-h-[75vh] rounded-t-xl border-t"
                    : "top-0 right-0 h-full w-80 lg:w-96 border-l"
                }
              `}
            >
              <Resources
                selectedNode={selectedNode}
                setSidebarOpen={setSidebarOpen}
                isMobile={isMobile}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Instructions */}
      {isMobile && (
        <div className="absolute top-4 left-4 right-4 z-30">
          <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <p className="text-sm text-gray-700 text-center">
              Tap on any node to view details and resources
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapPage;
