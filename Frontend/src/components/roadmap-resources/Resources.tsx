import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Home,
  Link2,
  LogOut,
  Maximize,
  Minimize,
  Plus,
  User,
  Users,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

type Resource = {
  id: string;
  title: string;
  type: "video" | "article" | "exercise";
  url: string;
  duration: string;
  completed: boolean;
};

type LearningNode = {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
  progress: number;
};

const Resources = ({ selectedNode, setSidebarOpen }: any) => {
  console.log(selectedNode);

  if (!selectedNode) return null;

  // Sample learning nodes data
  const learningNodes: LearningNode[] = [
    {
      id: "node-js",
      title: "Learn Node.js Basics (Node.js)",
      description:
        "Master the fundamentals of Node.js including modules, npm, file system, and asynchronous programming.",
      progress: 65,
      resources: [
        {
          id: "r1",
          title: "Introduction to Node.js",
          type: "video",
          url: "#",
          duration: "15 min",
          completed: true,
        },
        {
          id: "r2",
          title: "Working with Modules",
          type: "article",
          url: "#",
          duration: "10 min",
          completed: true,
        },
        {
          id: "r3",
          title: "File System Operations",
          type: "video",
          url: "#",
          duration: "20 min",
          completed: false,
        },
        {
          id: "r4",
          title: "Asynchronous Programming",
          type: "exercise",
          url: "#",
          duration: "30 min",
          completed: false,
        },
        {
          id: "r5",
          title: "Building a Simple API",
          type: "exercise",
          url: "#",
          duration: "45 min",
          completed: false,
        },
      ],
    },
    {
      id: "mongodb",
      title: "Learn MongoDB (MongoDB)",
      description:
        "Understand NoSQL databases and learn how to perform CRUD operations with MongoDB.",
      progress: 30,
      resources: [
        {
          id: "m1",
          title: "MongoDB Basics",
          type: "video",
          url: "#",
          duration: "20 min",
          completed: true,
        },
        {
          id: "m2",
          title: "Setting up MongoDB",
          type: "article",
          url: "#",
          duration: "15 min",
          completed: true,
        },
        {
          id: "m3",
          title: "CRUD Operations",
          type: "exercise",
          url: "#",
          duration: "40 min",
          completed: false,
        },
        {
          id: "m4",
          title: "Aggregation Framework",
          type: "video",
          url: "#",
          duration: "25 min",
          completed: false,
        },
      ],
    },
    {
      id: "dsa",
      title: "Learn DSA (Data Structures)",
      description:
        "Study essential data structures and algorithms for efficient problem-solving.",
      progress: 10,
      resources: [
        {
          id: "d1",
          title: "Arrays and Strings",
          type: "video",
          url: "#",
          duration: "30 min",
          completed: true,
        },
        {
          id: "d2",
          title: "Linked Lists",
          type: "article",
          url: "#",
          duration: "20 min",
          completed: false,
        },
        {
          id: "d3",
          title: "Stacks and Queues",
          type: "exercise",
          url: "#",
          duration: "35 min",
          completed: false,
        },
        {
          id: "d4",
          title: "Trees and Graphs",
          type: "video",
          url: "#",
          duration: "45 min",
          completed: false,
        },
        {
          id: "d5",
          title: "Sorting Algorithms",
          type: "exercise",
          url: "#",
          duration: "50 min",
          completed: false,
        },
      ],
    },
  ];
  const getResourceIcon = (type: string) => {
    switch (type) {
      case "video":
        return <BookOpen className="w-4 h-4" />;
      case "article":
        return <FileText className="w-4 h-4" />;
      case "exercise":
        return <FileText className="w-4 h-4" />;
      default:
        return <Link2 className="w-4 h-4" />;
    }
  };
  return (
    <div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">
            {selectedNode.label}
          </h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-gray-300 text-sm">{selectedNode.status}</p>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-white font-medium">Progress</h3>
            <span className="text-sm text-gray-300">
              {/* {selectedNode.progress}% */}
            </span>
          </div>
          <Progress value={50} className="h-2 " />
        </div>

        <div>
          <h3 className="text-white font-medium mb-3">Resources</h3>
          <div className="space-y-3">
            {/* {selectedNode.resources.map((resource) => (
                  <motion.div
                    key={resource.id}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="bg-gray-700 rounded-lg p-3 flex items-start"
                  >
                    <div className="flex-1">
                      <div className="flex items-center">
                        <div className="mr-2 text-blue-400">
                          {getResourceIcon(resource.type)}
                        </div>
                        <h4 className="text-white text-sm font-medium">
                          {resource.title}
                        </h4>
                      </div>
                      <div className="flex items-center mt-2 text-xs text-gray-400">
                        <Clock className="w-3 h-3 mr-1" />
                        <span>{resource.duration}</span>
                        <a
                          href={resource.url}
                          className="ml-auto text-blue-400 flex items-center"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="mr-1">Open</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <div className="ml-2 flex items-center h-full">
                      <Checkbox
                        id={`resource-${resource.id}`}
                        checked={resource.completed}
                        // onCheckedChange={() =>
                        //   handleResourceToggle(selectedNode.id, resource.id)
                        // }
                        className="data-[state=checked]:bg-green-500 data-[state=checked]:text-white border-gray-500"
                      />
                    </div>
                  </motion.div>
                ))} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
