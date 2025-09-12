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

export const signup = async (
  email: string,
  username: string,
  password: string
) => {
  console.log("Making signup API call with:", {
    email,
    username,
    password: "***",
  });
  try {
    const response = await api.post("/api/auth/signup", {
      email,
      username,
      password,
    });
    console.log("Signup API response:", response);
    return response;
  } catch (error) {
    console.error("Signup API error:", error);
    throw error;
  }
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
