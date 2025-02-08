import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface userState {
  userId: string | null;
  username: string | null;
  email: string | null;
  name: string | null;
  gender: string | null;
  college: string | null;
  year: string | null;
  branch: string | null;
  profileImage: string | null;
  roleName: string | null;
  skillCount: number | null;
  isProfileSetup: boolean;
  loading: boolean;
  error: boolean;
}

const initialState: userState = {
  userId: null,
  username: null,
  email: null,
  name: null,
  gender: null,
  college: null,
  year: null,
  branch: null,
  profileImage: null,
  roleName: null,
  skillCount: 0,
  isProfileSetup:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("isProfileSetup") || "false")
      : false,
  loading: false,
  error: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUserRequest(state) {
      state.loading = true;
    },

    updateUserSuccess(
      state,
      action: PayloadAction<{
        userId: string;
        username: string;
        email: string;
        name: string;
        gender: string;
        college: string;
        year: string;
        branch: string;
        isProfileSetup: boolean;
      }>
    ) {
      state.userId = action.payload.userId;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.name = action.payload.name;
      state.gender = action.payload.gender;
      state.college = action.payload.college;
      state.year = action.payload.year;
      state.branch = action.payload.branch;
      state.isProfileSetup = action.payload.isProfileSetup;
      state.loading = false;
    },

    updateUserFailure(state) {
      state.loading = false;
      state.error = true;
      state.isProfileSetup = false;
    },

    updateUserRole(
      state,
      action: PayloadAction<{
        roleName: string;
      }>
    ) {
      state.roleName = action.payload.roleName;
    },

    updateIsProfileSetup(
      state,
      action: PayloadAction<{ isProfileSetup: boolean }>
    ) {
      state.isProfileSetup = action.payload.isProfileSetup;
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "isProfileSetup",
          JSON.stringify(action.payload.isProfileSetup)
        );
      }
    },
  },
});

export const {
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
  updateUserRole,
  updateIsProfileSetup,
} = userSlice.actions;

export default userSlice.reducer;
