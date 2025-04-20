import { RootState } from "@/store";
import { createAsyncThunk, createSlice, GetThunkAPI } from "@reduxjs/toolkit";
import axios from "axios";

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: string;
  type: string;
}

interface Evaluation {
  score: number;
  accuracy: string;
  improvementTips: string[];
  suggestedResources: string[];
}

interface UserResponse {
  question: string;
  answer: string;
  type: "text" | "voice";
  time: string;
}

interface QA {
  question: string;
  answer: string;
  type: "text" | "voice";
  time: string;
  correctAnswer?: string;
  difficulty?: string;
  concept?: string;
}

interface InterviewAIState {
  questions: Question[];
  isLoading: boolean;
  error: string | null;
  currentQuestionIndex: number;
  evaluations: Evaluation[];
  userResponse: UserResponse[];
  qaList: QA[];
  skillId?:string
}

const initialState: InterviewAIState = {
  questions: [],
  isLoading: false,
  error: null,
  currentQuestionIndex: 0,
  evaluations: [],
  userResponse: [],
  qaList: [],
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
    console.log(res);
    return res.data.questions;
  }
);

//Thunk to submit answers
export const submitResponse = createAsyncThunk<
  any, // return type
  { userId: string; skillId: string }, // argument type
  { state: RootState } // to type `thunkAPI.getState()`
>("interviewAI/submitResponse", async ({ userId, skillId }, thunkAPI) => {
  const state = thunkAPI.getState();
  const qaList = state.aiInterview.qaList;

  const res = await axios.post("/api/interview/evaluate-answer", {
    userId,
    skillId,
    interviewType: "AI",
    qaList,
  });
  console.log(res);

  return res.data;
});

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
      state.userResponse = [];
      state.error = null;
    },

    addUserResponse(
      state,
      action: {
        payload: {
          question: string;
          answer: string;
          type: "text" | "voice";
          time: string;
        };
      }
    ) {
      state.userResponse.push(action.payload);
    },
    submitAnswerAndMoveNext(
      state,
      action: {
        payload: {
          question: string;
          answer: string;
          type: "text" | "voice";
          time: string;
        };
      }
    ) {
      state.userResponse.push(action.payload);
      state.currentQuestionIndex += 1;
    },
    addQAEntry(
      state,
      action: {
        payload: {
          question: Question;
          answer: string;
          type: "text" | "voice";
          time: string;
        };
      }
    ) {
      const { question, answer, type, time } = action.payload;
      state.qaList.push({
        question: question.question,
        answer,
        type,
        time,
        correctAnswer: question.correctAnswer,
        difficulty: question.difficulty,
        concept: question.concept,
      });
      state.currentQuestionIndex += 1;
    },
    addSkill(state, action:{payload:{skillId:string}}){
      state.skillId = action.payload.skillId
    },
    moveNextQuestion(state){
      state.currentQuestionIndex += 1;
    },
    movePreviousQuestion(state){
      state.currentQuestionIndex -= 1;
    }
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
      })

      .addCase(submitResponse.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(submitResponse.fulfilled, (state, action) => {
        state.evaluations = action.payload;
        state.isLoading = false;
      })

      .addCase(submitResponse.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch evaluation.";
      });
  },
});
export const {
  toNextQuestion,
  resetInterview,
  addUserResponse,
  submitAnswerAndMoveNext,
  addQAEntry,
  addSkill,
  moveNextQuestion,
  movePreviousQuestion
} = interviewAISlice.actions;
export default interviewAISlice.reducer;
