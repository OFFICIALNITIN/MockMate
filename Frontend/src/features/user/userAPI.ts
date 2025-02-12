import axios from "axios";

export const UpdateUserData = async (
  userId: string,
  gender: string,
  college: string,
  year: string,
  branch: string
) => {
  try {
    const response = await axios.post("/api/auth/update", {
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
  console.log(file, userId);
  try {
    const response = await axios.post(`/api/upload/${userId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error uploading image", error);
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
    const response = await axios.patch(`/api/users/updateUser`, {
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
    console.error(error);
    return error;
  }
};

export const getUserSkills = async (userId: string) => {
  try {
    const response = await axios.get(`/api/skills/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching user skills", error);
    return error;
  }
};

export const removeUserSkill = async (userId: string, skillId: string) => {
  try {
    const response = await axios.delete(
      `/api/skills/${userId}?skillId=${skillId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting skills", error);
    return error;
  }
};
