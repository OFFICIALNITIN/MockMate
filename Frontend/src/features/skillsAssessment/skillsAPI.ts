import api from "@/lib/axios";

export const startAssessment = async (skillName: string, userId: string) => {
  const response = await api.post("/api/assessments/start", {
    skillName,
    userId,
  });
  return response.data; // Return the resolved data
};

export const finishAssessment = async (
  userAnswer: string[],
  userId: string
) => {
  const response = await api.post("/api/assessments/submit", {
    userAnswer,
    userId,
  });
  return response.data;
};

export const checkStatus = async (skill: string) => {
  const response = await api.get("/api/assessments/status", { skill });
  return response.data;
};
