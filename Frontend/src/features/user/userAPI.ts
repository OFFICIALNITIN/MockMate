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
