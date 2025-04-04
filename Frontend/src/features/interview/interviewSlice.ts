import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface InterviewState {
  token: string | null;
  roomId: string | null;
  isValid: boolean | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: InterviewState = {
  token: "",
  roomId: "",
  isValid: false,
  isLoading: false,
  error: null,
};

export const fetchToken = createAsyncThunk(
  "interview/fetchToken",
  async (roomId: string) => {
    const response = await axios.post(`/api/meeting/getToken`, {
      roomId,
      participantName: "Candidate",
    });
    console.log(response);
    return response.data;
  }
);

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchToken.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(fetchToken.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.roomId = action.payload.roomId;
        state.isLoading = false;
      })

      .addCase(fetchToken.rejected, (state, action) => {
        state.error = action.error.message || "Failed to fetch token";
        state.isLoading = false;
      });
  },
});

export default interviewSlice.reducer;
