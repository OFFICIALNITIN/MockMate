import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AssessmentState {
  role: string | null;
  skills: string[];
  currentStep: number;
  assessment: {
    skillName: string | null;
    questions: {
      difficulty: string;
      questionText: string;
      options: string[];
      userAnswer: string | null;
    }[];
    currentQuestionIndex: number;
    score: number;
    level: string | null;
  };
  loading: boolean;
  error: string | null;
}

const initialState: AssessmentState = {
  role: null,
  skills: [],
  currentStep: 1,
  assessment: {
    skillName: null,
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    level: null,
  },
  loading: false,
  error: null,
};

const skillsSlice = createSlice({
  name: "skills",
  initialState,
  reducers: {
    setRole(state, action: PayloadAction<string>) {
      state.role = action.payload;
    },

    setSkills(state, action: PayloadAction<string[]>) {
      state.skills = action.payload;
    },
    nextStep(state) {
      state.currentStep += 1;
    },
    previousStep(state) {
      state.currentStep -= 1;
    },

    startAssessmentRequest(state) {
      state.loading = true;
      state.error = null;
    },
    startAssessmentSuccess(
      state,
      action: PayloadAction<{
        skillName: string;
        questions: {
          difficulty: string;
          questionText: string;
          options: string[];
        }[];
      }>
    ) {
      state.assessment.skillName = action.payload.skillName;
      state.assessment.questions = action.payload.questions.map((q) => ({
        ...q,
        userAnswer: null,
      }));
      state.assessment.currentQuestionIndex = 0;
      state.assessment.score = 0;
      state.assessment.level = null;
      state.loading = false;
    },

    stateAssessmentFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },

    submitAnswer(
      state,
      action: PayloadAction<{ questionIndex: number; answer: string }>
    ) {
      state.assessment.questions[action.payload.questionIndex].userAnswer =
        action.payload.answer;
    },

    setAssessmentScore(state, action: PayloadAction<number>) {
      state.assessment.score = action.payload;
    },

    setAssessmentLevel(state, action: PayloadAction<string>) {
      state.assessment.level = action.payload;
    },
  },
});

export const {
  setRole,
  setSkills,
  nextStep,
  previousStep,
  startAssessmentRequest,
  startAssessmentSuccess,
  stateAssessmentFailure,
  submitAnswer,
  setAssessmentScore,
  setAssessmentLevel,
} = skillsSlice.actions;

export default skillsSlice.reducer;
