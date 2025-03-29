const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateInterviewQuestions = async (skillName, skillScore, interviewType) => {
  try {
    // Determine question mix based on skill score
    let questionMix = "";
    if (skillScore >= 70) {
      questionMix = "5 advanced, 3 intermediate, 1 basic question";
    } else if (skillScore >= 40) {
      questionMix = "3 advanced, 5 intermediate, 1 basic question";
    } else {
      questionMix = "1 advanced, 3 intermediate, 5 basic questions";
    }

    const prompt = `
      Generate technical interview questions for ${interviewType} interview.
      Skill: ${skillName}
      User Skill Level: ${skillScore}/100
      Question Mix: ${questionMix}

      For each question provide:
      - Question text
      - 4 answer options (for MCQ)
      - Correct answer
      - Difficulty level (Easy/Medium/Hard)
      - Key concept being tested

      Format as JSON array:
      [{
        "question": "...",
        "options": ["...", "...", "...", "..."],
        "correctAnswer": "...",
        "difficulty": "...",
        "concept": "..."
      }]
    `;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Parse and validate response
    const questions = JSON.parse(response.text());
    if (!Array.isArray(questions)) {
      throw new Error("Invalid question format received from AI");
    }

    return questions;
  } catch (error) {
    console.error("AI Interview Service Error:", error);
    throw new Error("Failed to generate interview questions");
  }
};

const evaluateInterviewAnswer = async (question, userAnswer, skillName, skillScore) => {
  try {
    const prompt = `
      Evaluate this interview answer considering:
      - Skill: ${skillName}
      - User's skill level: ${skillScore}/100
      - Question: ${question.question}
      - Correct answer: ${question.correctAnswer}
      - User's answer: ${userAnswer}

      Provide detailed feedback in this JSON format:
      {
        "score": 0-100,
        "accuracy": "text evaluation",
        "improvementTips": ["tip1", "tip2", "tip3"],
        "suggestedResources": ["resource1", "resource2"]
      }
    `;

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return JSON.parse(response.text());
  } catch (error) {
    console.error("AI Evaluation Error:", error);
    throw new Error("Failed to evaluate answer");
  }
};

module.exports = {
  generateInterviewQuestions,
  evaluateInterviewAnswer
};