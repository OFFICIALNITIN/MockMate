import api from "@/lib/axios";

// interface UserResponse {
//   message: string;
//   newUser: {
//     _id: string;
//     username: string;
//     name: string;
//     email: string;
//   };
// }

export const signin = async (username: string, password: string) => {
  const response = await api.post("/api/auth/signin", { username, password });
  return response;
};

export const signup = async (email: string) => {
  await api.post("/api/auth/signup", { email });
};

export const verifyOtpAndRegister = async (
  email: string,
  otp: string,
  username: string,
  name: string,
  password: string
) => {
  const response = await api.post("/api/auth/verify-otp", {
    email,
    otp,
    username,
    name,
    password,
  });
  return response.data;
};
