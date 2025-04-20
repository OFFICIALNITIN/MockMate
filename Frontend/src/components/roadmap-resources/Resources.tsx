import { useState, useEffect } from "react";
import {
  BookOpen,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Link2,
  X,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  updateTopicProgress, 
  setTopicCompleted, 
  resetProgressError,
  selectProgressStatus
} from "@/features/roadmap/roadmapSlice";

// Define proper types for the component
interface Topic {
  _id: string;
  name: string;
  description: string;
  order: number;
  resources: string[];
  isCompleted: boolean;
}

interface SelectedNodeData {
  id: string;
  label: string;
  data: {
    id: string;
    label: string;
    status: string;
    progress?: number;
    step_description?: string;
    skill_id: string;
    topics?: Topic[];
  };
}

interface ResourcesProps {
  selectedNode: SelectedNodeData;
  setSidebarOpen: (open: boolean) => void;
  roadmapStep?: any;
}

const Resources = ({ selectedNode, setSidebarOpen, roadmapStep }: ResourcesProps) => {
  // Local state for UI feedback
  const [localTopics, setLocalTopics] = useState<Topic[]>([]);
  const [progress, setProgress] = useState<number>(0);
  
  // Local loading state for individual topic updates
  const [localLoading, setLocalLoading] = useState<Record<string, boolean>>({});
  
  // Local success messages
  const [successMessages, setSuccessMessages] = useState<Record<string, boolean>>({});

  const { userId, roleId } = useSelector((state: RootState) => state.users);
  const dispatch = useDispatch();
  
  // Get progress update status from Redux
  const progressStatus = useSelector(selectProgressStatus);

  // Clear any errors when unmounting or when selectedNode changes
  useEffect(() => {
    return () => {
      dispatch(resetProgressError());
    };
  }, [dispatch, selectedNode]);

  // Initialize local state from props
  useEffect(() => {
    if (selectedNode?.data?.topics) {
      setLocalTopics(selectedNode.data.topics);
      
      // Calculate progress based on completed topics
      if (selectedNode.data.topics.length > 0) {
        const completedCount = selectedNode.data.topics.filter(topic => topic.isCompleted).length;
        const newProgress = Math.round((completedCount / selectedNode.data.topics.length) * 100);
        setProgress(newProgress);
      }
    }
  }, [selectedNode]);

  if (!selectedNode) return null;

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

  const handleResourceToggle = async (nodeId: string, resourceId: string, index: number, skill_id: string) => {
    if (!userId || !roleId) {
      // Handle missing user info error
      return;
    }

    // Set local loading state for this specific resource
    setLocalLoading({ ...localLoading, [index]: true });
    
    // Clear any previous success messages
    const newSuccess = { ...successMessages };
    delete newSuccess[index];
    setSuccessMessages(newSuccess);

    // Get current completion state
    const currentState = localTopics[index]?.isCompleted || false;
    const newCompletionState = !currentState;
    
    try {
      // Optimistic update - Update Redux store immediately for better UX
      dispatch(setTopicCompleted({
        roadmapId: resourceId,
        topicIndex: index,
        isCompleted: newCompletionState
      }));
      
      // Also update local state for this component
      const updatedTopics = localTopics.map((topic, i) => {
        if (i === index) {
          return { ...topic, isCompleted: newCompletionState };
        }
        return topic;
      });
      
      setLocalTopics(updatedTopics);
      
      // Calculate new progress
      const completedCount = updatedTopics.filter(topic => topic.isCompleted).length;
      const newProgress = Math.round((completedCount / updatedTopics.length) * 100);
      setProgress(newProgress);

      // Make API call through Redux thunk
      await dispatch(updateTopicProgress({
        roleId,
        userId,
        skillId: skill_id,
        roadmapId: resourceId,
        topicIndex: index,
        status: newCompletionState ? "true" : "false"
      })).unwrap(); // unwrap() to catch errors
      
      // Show success message on success
      setSuccessMessages({ ...successMessages, [index]: true });
      
    } catch (error) {
      console.error("Failed to update progress:", error);
      
      // If API call fails, revert the optimistic update in Redux
      dispatch(setTopicCompleted({
        roadmapId: resourceId,
        topicIndex: index,
        isCompleted: currentState // Revert to original state
      }));
      
      // Also revert local state
      const revertedTopics = localTopics.map((topic, i) => {
        if (i === index) {
          return { ...topic, isCompleted: currentState };
        }
        return topic;
      });
      
      setLocalTopics(revertedTopics);
      
      // Recalculate progress
      const completedCount = revertedTopics.filter(topic => topic.isCompleted).length;
      const revertedProgress = Math.round((completedCount / revertedTopics.length) * 100);
      setProgress(revertedProgress);
      
    } finally {
      // Clear local loading state
      const newLoading = { ...localLoading };
      delete newLoading[index];
      setLocalLoading(newLoading);
      
      // Clear success message after 3 seconds
      if (successMessages[index]) {
        setTimeout(() => {
          const updatedSuccess = { ...successMessages };
          delete updatedSuccess[index];
          setSuccessMessages(updatedSuccess);
        }, 3000);
      }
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
          <p className="text-gray-300 text-sm">{selectedNode?.data?.step_description}</p>
        </div>

        {/* Display global error if present */}
        {progressStatus.error && (
          <Alert variant="destructive" className="bg-red-900 border-red-700 py-2 mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              {progressStatus.error}
            </AlertDescription>
          </Alert>
        )}

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-white font-medium">Progress</h3>
            <span className="text-sm text-gray-300">
              {progress}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div>
          <h3 className="text-white font-medium mb-3">Resources</h3>
          {localTopics && localTopics.length > 0 ? (
            <div className="space-y-3">
              {localTopics.map((topic, index) => (
                <motion.div
                  key={topic._id || index}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="bg-gray-700 rounded-lg p-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center">
                        <h4 className="text-white text-sm font-medium">
                          {topic.name}
                        </h4>
                      </div>
                      {topic.description && (
                        <p className="text-gray-400 text-xs mt-1">{topic.description}</p>
                      )}
                      {topic.resources && topic.resources.length > 0 && (
                        <div className="mt-2">
                          <details className="text-xs">
                            <summary className="text-blue-400 cursor-pointer">View resources</summary>
                            <ul className="mt-1 ml-2 space-y-1">
                              {topic.resources.map((resource, idx) => (
                                <li key={idx}>
                                  <a 
                                    href={resource} 
                                    className="text-blue-300 hover:underline flex items-center"
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                  >
                                    <ExternalLink className="w-3 h-3 mr-1" />
                                    {resource.length > 30 ? resource.substring(0, 30) + '...' : resource}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </details>
                        </div>
                      )}
                    </div>
                    <div className="ml-2 flex items-center h-full">
                      <Checkbox
                        id={`resource-${topic._id || index}`}
                        checked={topic.isCompleted}
                        disabled={localLoading[index] || progressStatus.updating}
                        onCheckedChange={() =>
                          handleResourceToggle(
                            selectedNode?.data?.id, 
                            selectedNode.id, 
                            index, 
                            selectedNode?.data?.skill_id
                          )
                        }
                        className="data-[state=checked]:bg-green-500 data-[state=checked]:text-white border-gray-500"
                      />
                      {localLoading[index] && (
                        <div className="ml-2 animate-spin rounded-full h-4 w-4 border-2 border-b-transparent border-white"></div>
                      )}
                    </div>
                  </div>
                  
                  {/* Success message */}
                  {successMessages[index] && (
                    <AnimatePresence>
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2"
                      >
                        <Alert className="bg-green-900 border-green-700 py-2">
                          <CheckCircle className="h-4 w-4" />
                          <AlertDescription className="text-xs">
                            Progress updated successfully
                          </AlertDescription>
                        </Alert>
                      </motion.div>
                    </AnimatePresence>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm">No resources available for this topic.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Resources;