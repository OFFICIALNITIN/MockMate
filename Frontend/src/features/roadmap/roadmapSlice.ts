import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface RoadmapStep {
  _id: string;
  role_id: string;
  skill_id: {
    _id: string;
    category: string;
    skillName: string;
  };
  step_name: string;
  step_description: string;
  step_order: number;
  status: string;
  score: number;
  loading: boolean;
}

interface RoadmapState {
  data: RoadmapStep[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export const fetchRoadmap = createAsyncThunk(
  `roadmap/fetchRoadmap`,
  async ({ roleId, userId }: { roleId: string; userId: string }) => {
    const response = await axios.get(
      `/api/roadmap/${roleId}?user_id=${userId}`
    );
    console.log(response);
    return response.data as RoadmapStep[];
  }
);

const initialState: RoadmapState = {
  data: [],
  status: "idle",
  error: null,
};

const roadmapSlice = createSlice({
  name: "roadmap",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoadmap.pending, (state) => {
        state.status = "loading";
      })

      .addCase(
        fetchRoadmap.fulfilled,
        (state, action: PayloadAction<RoadmapStep[]>) => {
          state.status = "succeeded";
          state.data = action.payload;
        }
      )

      .addCase(fetchRoadmap.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch roadmap";
      });
  },
});

export default roadmapSlice.reducer;
