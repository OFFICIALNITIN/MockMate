import axios from "axios";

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
  const response = await axios.post("/api/auth/signin", { username, password });
  console.log(response);
  return response;
};

export const signup = async (email: string) => {
  console.log(email);
  await axios.post("/api/auth/signup", { email });
};

export const verifyOtpAndRegister = async (
  email: string,
  otp: string,
  username: string,
  name: string,
  password: string
) => {
  try {
    console.log("calling api");
    const response = await axios.post("/api/auth/verify-otp", {
      email,
      otp,
      username,
      name,
      password,
    });
    return response.data;
  } catch (error: any) {
    console.log(
      "Error in verify otp and register:",
      error.response.data || error.message
    );
    throw error;
  }
};
