import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  user: {
    userId: string;
    username: string;
    email: string;
    name: string;
  } | null;
  token: string | null;
  isProfileSetup: boolean;
  otpSent: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isProfileSetup: false,
  otpSent: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    //LOGIN ACTIONS
    loginRequest(state) {
      state.loading = true;
    },

    loginSuccess(
      state,
      action: PayloadAction<{
        userId: string;
        token: string;
        username: string;
        email: string;
        name: string;
      }>
    ) {
      state.user = {
        userId: action.payload.userId,
        username: action.payload.username,
        email: action.payload.email,
        name: action.payload.name,
      };
      state.token = action.payload.token;
      state.loading = false;
    },

    loginFailure(state) {
      state.user = null;
      state.loading = false;
    },

    //SIGNUP ACTIONS
    signupRequest(state) {
      state.loading = true;
      state.error = null;
    },

    signupSuccess(state) {
      state.otpSent = true;
      state.loading = false;
    },

    signupFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },

    // OTP Verification ACTIONS

    verifyOtpRequest(state) {
      state.loading = true;
      state.error = null;
    },

    verifyOtpSuccess(
      state,
      action: PayloadAction<{
        userId: string;
        Username: string;
        Email: string;
        Name: string;
      }>
    ) {
      state.user = {
        userId: action.payload.userId,
        username: action.payload.Username,
        email: action.payload.Email,
        name: action.payload.Name,
      };
      state.otpSent = false;
      state.loading = false;
    },

    verifyOtpFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },

    logout(state) {
      state.user = null;
      state.token = null;
      state.loading = false;
    },

    updateIsProfileSetupStatus(state) {
      state.isProfileSetup = true;
    },
  },
});

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  signupRequest,
  signupSuccess,
  signupFailure,
  verifyOtpRequest,
  verifyOtpSuccess,
  verifyOtpFailure,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
