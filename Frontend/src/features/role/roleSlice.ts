import api from "@/lib/axios";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface Role {
  _id: string;
  roleName: string;
  recommendedSkills: string[];
}

interface RoleState {
  roles: Role[];
  selectedRoleName: string | null;
  selectedRoleId: string | null;
  recommendedSkills: string[];
  selectedSkills: string[];

  loading: boolean;
  error: string | null;
}

const initialState: RoleState = {
  roles: [],
  selectedRoleName: null,
  selectedRoleId: null,
  recommendedSkills: [],
  selectedSkills: [],
  loading: false,
  error: null,
};

export const fetchRoles = createAsyncThunk("roles/fetchRoles", async () => {
  const response = await api.get("/api/roles/");
  return response.data;
});

export const selectRole = createAsyncThunk(
  "roles/selectRole",
  async ({ userId, roleId }: { userId: string; roleId: string }) => {
    const response = await api.post("/api/roles/select-role", {
      userId,
      roleId,
    });
    return {
      roleId,
      skills: response.data.skills,
      roleName: response.data.roleName,
    };
  }
);

const roleSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {
    addSelectedSkill: (state, action: PayloadAction<string>) => {
      if (!state.selectedSkills.includes(action.payload)) {
        state.selectedSkills.push(action.payload);
      }
    },
    removeSelectedSkill: (state, action: PayloadAction<string>) => {
      state.selectedSkills = state.selectedSkills.filter(
        (skill) => skill !== action.payload
      );
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoles.fulfilled, (state, action: PayloadAction<Role[]>) => {
        state.roles = action.payload;
        state.loading = false;
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.error = action.error.message || "Failed to fetch roles";
        state.loading = false;
      })

      .addCase(selectRole.fulfilled, (state, action) => {
        state.selectedRoleId = action.payload.roleId;
        state.recommendedSkills = action.payload.skills;
        state.selectedRoleName = action.payload.roleName;
      })
      .addCase(selectRole.rejected, (state, action) => {
        state.error = action.error.message || "Failed to select role";
      });
  },
});

export const { addSelectedSkill, removeSelectedSkill } = roleSlice.actions;

export default roleSlice.reducer;
