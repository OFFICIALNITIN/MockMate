import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  user: { username: string; email: string; image: string; role: string } | null;
  token: string | null;
  otpSent: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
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
        username: string;
        email: string;
        token: string;
        image: string;
        role: string;
      }>
    ) {
      state.user = {
        username: action.payload.username,
        email: action.payload.email,
        image: action.payload.image,
        role: action.payload.role,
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
        username: string;
        email: string;
        image: string;
        role: string;
      }>
    ) {
      state.user = {
        username: action.payload.username,
        email: action.payload.email,
        image: action.payload.image,
        role: action.payload.role,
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
