import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Question {
  difficulty: string;
  questionText: string;
  options: string[];
}

interface Assessment {
  skillName: string | null | undefined;
  questions: Question[];
  currentQuestionIndex: number;
  userAnswer: { questionIndex: number; answer: string }[];
  score: number;
  level?: string | null;
}

interface AssessmentState {
  role?: string | null | undefined;
  skills: string[];
  currentStep: number;
  assessment: Assessment;
  startTime: number | null;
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
    userAnswer: [],
    score: 0,
    level: null,
  },
  startTime: null,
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
        startTime: null;
      }>
    ) {
      state.assessment.skillName = action.payload.skillName;
      state.assessment.questions = action.payload.questions.map((q) => ({
        ...q,
        userAnswer: [],
      }));
      state.assessment.currentQuestionIndex = 0;
      state.assessment.userAnswer = [];
      state.assessment.score = 0;
      state.assessment.level = null;
      state.startTime = action.payload.startTime;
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
      const { questionIndex, answer } = action.payload;

      const existingAnswerIndex = state.assessment.userAnswer.findIndex(
        (ua) => ua.questionIndex === questionIndex
      );

      if (existingAnswerIndex >= 0) {
        state.assessment.userAnswer[existingAnswerIndex].answer = answer;
      } else {
        state.assessment.userAnswer.push({ questionIndex, answer });
      }
    },

    setAssessmentScore(state, action: PayloadAction<number>) {
      state.assessment.score = action.payload;
    },

    setAssessmentLevel(state, action: PayloadAction<string>) {
      state.assessment.level = action.payload;
    },
    setAssessmentStartTime(
      state,
      action: PayloadAction<{ startTime: number }>
    ) {
      state.startTime = action.payload.startTime;
    },

    setSavedAnswers(
      state,
      action: PayloadAction<{ questionIndex: number; answer: string }[]>
    ) {
      state.assessment.userAnswer = action.payload;
    },

    nextQuestion(state) {
      if (
        state.assessment.currentQuestionIndex <
        state.assessment.questions.length - 1
      ) {
        state.assessment.currentQuestionIndex += 1;
      }
    },

    prevQuestion(state) {
      if (state.assessment.currentQuestionIndex > 0) {
        state.assessment.currentQuestionIndex -= 1;
      }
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
  nextQuestion,
  prevQuestion,
  setAssessmentStartTime,
  setSavedAnswers,
} = skillsSlice.actions;

export default skillsSlice.reducer;
