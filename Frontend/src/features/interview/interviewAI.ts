import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: string;
  concept: string;
}

interface Evaluation {
  score: number;
  accuracy: string;
  improvementTips: string[];
  suggestedResources: string[];
}

interface InterviewAIState {
  questions: Question[];
  isLoading: boolean;
  error: string | null;
  currentQuestionIndex: number;
  evaluations: Evaluation[];
}

const initialState: InterviewAIState = {
  questions: [],
  isLoading: false,
  error: null,
  currentQuestionIndex: 0,
  evaluations: [],
};

// Thunk to fetch questions
export const fetchAIQuestions = createAsyncThunk(
  "interviewAI/fetchQuestions",
  async ({
    userId,
    skillId,
    interviewType,
  }: {
    userId: string;
    skillId: string;
    interviewType: string;
  }) => {
    const res = await axios.post("/api/interview/generate-questions", {
      userId,
      skillId,
      interviewType,
    });
    return res.data.questions;
  }
);

const interviewAISlice = createSlice({
  name: "interviewAI",
  initialState,
  reducers: {
    toNextQuestion(state) {
      state.currentQuestionIndex += 1;
    },

    resetInterview(state) {
      state.questions = [];
      state.currentQuestionIndex = 0;
      state.evaluations = [];
      state.error = null;
    },
  },

  extraReducers(builder) {
    builder

      .addCase(fetchAIQuestions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(fetchAIQuestions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.questions = action.payload;
      })

      .addCase(fetchAIQuestions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch questions";
      });
  },
});
export const { toNextQuestion, resetInterview } = interviewAISlice.actions;
export default interviewAISlice.reducer;
