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
  profileImage?: string | null;
  roleName: string | null;
  roleId: string | null;
  skills?: string[];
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
  roleId: null,
  skills: [],
  skillCount: 0,
  isProfileSetup:
    typeof window !== "undefined"
      ? (() => {
          try {
            const item = localStorage.getItem("isProfileSetup");
            return item === "true";
          } catch {
            return false;
          }
        })()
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
        UserId: string;
        Username: string;
        Email: string;
        FullName: string;
        Gender: string;
        College: string;
        Year: string;
        Branch: string;
        RoleId: string;
        RoleName: string;
        Skills: string[];
        SkillCount: number;
        ProfileImage: string;
      }>
    ) {
      state.userId = action.payload.UserId;
      state.username = action.payload.Username;
      state.email = action.payload.Email;
      state.name = action.payload.FullName;
      state.gender = action.payload.Gender;
      state.college = action.payload.College;
      state.year = action.payload.Year;
      state.branch = action.payload.Branch;
      state.roleName = action.payload.RoleName;
      state.roleId = action.payload.RoleId;
      state.skills = action.payload.Skills;
      state.skillCount = action.payload.SkillCount;
      state.profileImage = action.payload.ProfileImage;
      state.loading = false;
    },

    updateUserFailure(state) {
      state.loading = false;
      state.error = true;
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
    updateUserProfileImage(
      state,
      action: PayloadAction<{
        file: string;
      }>
    ) {
      state.profileImage = action.payload.file;
    },

    updateUserSkills(state, action: PayloadAction<string[]>) {
      state.skills = action.payload;
      state.skillCount = action.payload.length;
      state.loading = false;
    },

    removeSkill(state, action: PayloadAction<string>) {
      state.skills = state.skills
        ? state.skills.filter((skill) => skill !== action.payload)
        : [];
      state.skillCount = state.skills ? state.skills.length : 0;
    },

    updateUserProfile(
      state,
      action: PayloadAction<{
        UserId: string;
        FullName: string;
        Gender: string;
        Username: string;
        College: string;
        Year: string;
        Branch: string;
        roleId: string;
        email: string;
      }>
    ) {
      state.userId = action.payload.UserId;
      state.name = action.payload.FullName;
      state.gender = action.payload.Gender;
      state.username = action.payload.Username;
      state.college = action.payload.College;
      state.year = action.payload.Year;
      state.branch = action.payload.Branch;
      state.roleId = action.payload.roleId;
      state.email = action.payload.email;
      state.loading = false;
    },
  },
});

export const {
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
  updateUserRole,
  updateIsProfileSetup,
  updateUserSkills,
  updateUserProfileImage,
  updateUserProfile,
  removeSkill,
} = userSlice.actions;

export default userSlice.reducer;
