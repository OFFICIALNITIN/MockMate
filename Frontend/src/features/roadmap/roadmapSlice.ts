import api from "@/lib/axios";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

type Topic = {
  _id: string;
  name: string;
  description: string;
  order: number;
  resources: string[];
  isCompleted?: boolean;
};

type Skill = {
  _id: string;
  skillName: string;
  category: string;
  description: string;
  roles: string[];
  popularity: number;
  difficultyLevel: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export interface RoadmapStep {
  _id: string;
  role_id: string;
  skill_id: Skill;
  step_name: string;
  step_description: string;
  step_order: number;
  status: string;
  score: number;
  topics: Topic[];
  progress?: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface RoadmapState {
  data: RoadmapStep[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  progressStatus: {
    updating: boolean;
    error: string | null;
  };
}

export const fetchRoadmap = createAsyncThunk(
  "roadmap/fetchRoadmap",
  async ({ roleId, userId }: { roleId: string; userId: string }) => {
    const response = await api.get(`/api/roadmap/${roleId}?user_id=${userId}`);
    return response.data as RoadmapStep[];
  }
);

export const updateTopicProgress = createAsyncThunk(
  "roadmap/updateTopicProgress",
  async ({
    roleId,
    userId,
    skillId,
    roadmapId,
    topicIndex,
    status,
  }: {
    roleId: string;
    userId: string;
    skillId: string;
    roadmapId: string;
    topicIndex: number;
    status: string;
  }) => {
    const response = await api.put(`/api/roadmap/progress/${roleId}`, {
      user_id: userId,
      skill_id: skillId,
      status: status,
      roadmap_id: roadmapId,
      topic_index: topicIndex,
    });

    // Return data needed to update the state
    return {
      roadmapId,
      topicIndex,
      isCompleted: status === "true",
      responseData: response.data,
    };
  }
);

const initialState: RoadmapState = {
  data: [],
  status: "idle",
  error: null,
  progressStatus: {
    updating: false,
    error: null,
  },
};

const roadmapSlice = createSlice({
  name: "roadmap",
  initialState,
  reducers: {
    // Manual update for optimistic UI updates
    setTopicCompleted: (
      state,
      action: PayloadAction<{
        roadmapId: string;
        topicIndex: number;
        isCompleted: boolean;
      }>
    ) => {
      const { roadmapId, topicIndex, isCompleted } = action.payload;
      const roadmapIndex = state.data.findIndex(
        (step) => step._id === roadmapId
      );

      if (roadmapIndex !== -1 && state.data[roadmapIndex].topics[topicIndex]) {
        // Create a new topic object with the updated isCompleted status
        const updatedTopics = state.data[roadmapIndex].topics.map(
          (topic, i) => {
            if (i === topicIndex) {
              return { ...topic, isCompleted };
            }
            return topic;
          }
        );

        // Update the topics array
        state.data[roadmapIndex] = {
          ...state.data[roadmapIndex],
          topics: updatedTopics,
        };

        // Recalculate progress percentage
        const completedCount = updatedTopics.filter(
          (topic) => topic.isCompleted
        ).length;
        const totalTopics = updatedTopics.length;
        const progress =
          totalTopics > 0
            ? Math.round((completedCount / totalTopics) * 100)
            : 0;

        // Update the progress field
        state.data[roadmapIndex].progress = progress;
      }
    },

    // Reset any progress update errors
    resetProgressError: (state) => {
      state.progressStatus.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch roadmap cases
      .addCase(fetchRoadmap.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        fetchRoadmap.fulfilled,
        (state, action: PayloadAction<RoadmapStep[]>) => {
          state.status = "succeeded";

          // Process the data to calculate progress for each roadmap step
          const processedData = action.payload.map((step) => {
            // Calculate progress percentage if topics exist
            if (step.topics && step.topics.length > 0) {
              const completedCount = step.topics.filter(
                (topic) => topic.isCompleted
              ).length;
              const progress = Math.round(
                (completedCount / step.topics.length) * 100
              );
              return { ...step, progress };
            }
            return step;
          });

          state.data = processedData;
        }
      )
      .addCase(fetchRoadmap.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch roadmap";
      })

      // Update topic progress cases
      .addCase(updateTopicProgress.pending, (state) => {
        state.progressStatus.updating = true;
        state.progressStatus.error = null;
      })
      .addCase(updateTopicProgress.fulfilled, (state, action) => {
        state.progressStatus.updating = false;

        // No need to update state here if using optimistic updates
        // We already updated the state in the setTopicCompleted reducer
        // But you could add additional logic here if needed based on the server response
      })
      .addCase(updateTopicProgress.rejected, (state, action) => {
        state.progressStatus.updating = false;
        state.progressStatus.error =
          action.error.message || "Failed to update progress";
      });
  },
});

// Export actions
export const { setTopicCompleted, resetProgressError } = roadmapSlice.actions;

// Export selector to get a specific roadmap step by ID
export const selectRoadmapStepById = (
  state: { roadmap: RoadmapState },
  id: string
) => state.roadmap.data.find((step) => step._id === id);

// Export selector to get the progress update status
export const selectProgressStatus = (state: { roadmap: RoadmapState }) =>
  state.roadmap.progressStatus;

export default roadmapSlice.reducer;
