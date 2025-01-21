import axios from "axios";

export const UpdateUserData = (
  userId: string,
  gender: string,
  college: string,
  year: string,
  branch: string
) => {
  const response = axios.post("/api/auth/update", {
    userId,
    gender,
    college,
    year,
    branch,
  });
  return response;
};
