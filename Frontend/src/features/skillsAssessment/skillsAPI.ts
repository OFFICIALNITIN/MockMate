import axios from "axios";

export const startAssessment = async (skillName: string, userId: string) => {
  try {
    const response = await axios.post("/api/assessments/start", {
      skillName,
      userId,
    });
    return response.data; // Return the resolved data
  } catch (error: any) {
    console.error(
      "Error in startAssessment:",
      error.response?.data || error.message
    );
    throw error; // Rethrow error for caller to handle
  }
};

export const finishAssessment = async (
  userAnswer: string[],
  userId: string
) => {
  try {
    const response = await axios.post("/api/assessments/submit", {
      userAnswer,
      userId,
    });
    return response.data;
  } catch (error: any) {
    console.error(
      "Error in FinishAssessment:",
      error.response?.data || error.message
    );
    throw error;
  }
};
