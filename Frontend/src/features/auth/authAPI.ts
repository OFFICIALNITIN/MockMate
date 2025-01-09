import axios from "axios";

export const signin = (username: string, password: string) => {
  const response = axios.post("/api/auth/signin", { username, password });
  return response;
};

export const signup = async (email: string) => {
  axios.post("/api/auth/signup", { email });
};

export const verifyOtpAndRegister = (
  email: string,
  otp: string,
  username: string,
  name: string,
  password: string
) => {
  axios.post("/api/auth/verify-otp", { email, otp, username, name, password });
  return;
};
