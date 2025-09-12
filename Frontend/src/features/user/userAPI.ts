import api from "@/lib/axios";
import axios from "axios";

export const UpdateUserData = async (
  userId: string,
  gender: string,
  college: string,
  year: string,
  branch: string
) => {
  try {
    const response = await api.post("/api/auth/update", {
      userId,
      gender,
      college,
      year,
      branch,
    });

    return response.data;
  } catch (error) {
    return error;
  }
};

export const updateProfileImage = async (file: File, userId: string) => {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const response = await api.post(`/api/upload/${userId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    return error;
  }
};

export const updateUser = async (
  userId: string,
  college: string,
  year: string,
  branch: string,
  fullName: string,
  email: string,
  skills: string,
  role: string
) => {
  try {
    const response = await api.patch(`/api/users/updateUser`, {
      userId,
      college,
      year,
      branch,
      fullName,
      email,
      skills,
      role,
    });
    return response.data;
  } catch (error) {
    return error;
  }
};

export const getUserSkills = async (userId: string) => {
  try {
    const response = await api.get(`/api/skills/${userId}`);
    return response.data;
  } catch (error) {
    return error;
  }
};

export const removeUserSkill = async (userId: string, skillId: string) => {
  try {
    const response = await api.delete(
      `/api/skills/${userId}?skillId=${skillId}`
    );
    return response.data;
  } catch (error) {
    return error;
  }
};
