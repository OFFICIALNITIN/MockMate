const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateInterviewQuestions = async (skillName, skillScore, interviewType) => {
  try {
    const prompt = `
      Generate 5 technical interview questions for ${interviewType} interview.
      Skill: ${skillName}
      User Skill Level: ${skillScore}/100

      For each question provide STRICTLY in this JSON format:
      {
        "question": "Question text?",
        "options": ["Option1", "Option2", "Option3", "Option4"],
        "correctAnswer": "Exact correct option text",
        "difficulty": "Easy/Medium/Hard",
        "concept": "Specific concept tested"
      }

      Return ONLY a valid JSON array of these objects with no additional text or markdown.
      Example:
      [
        {
          "question": "What is closure in JavaScript?",
          "options": [
            "A function plus its lexical environment",
            "A way to hide variables",
            "A type of loop",
            "An ES6 feature"
          ],
          "correctAnswer": "A function plus its lexical environment",
          "difficulty": "Medium",
          "concept": "Closures"
        }
      ]
    `;

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Clean the response and parse
    const responseText = response.text().trim();
    const jsonStart = responseText.indexOf('[');
    const jsonEnd = responseText.lastIndexOf(']') + 1;
    const jsonString = responseText.slice(jsonStart, jsonEnd);

    const questions = JSON.parse(jsonString);
    
    if (!Array.isArray(questions)) {
      throw new Error("AI did not return valid question array");
    }

    return questions;
  } catch (error) {
    console.error("AI Interview Service Error:", error);
    throw new Error(`Question generation failed: ${error.message}`);
  }
};

const evaluateInterviewAnswer = async (question, userAnswer, skillName, skillScore) => {
  try {
    const prompt = `
      Evaluate this interview answer strictly in JSON format:
      {
        "skill": "${skillName}",
        "userSkillLevel": ${skillScore},
        "question": "${question.question}",
        "correctAnswer": "${question.correctAnswer}",
        "userAnswer": "${userAnswer}",
        "evaluation": {
          "score": 0-100,
          "accuracy": "Brief assessment",
          "improvementTips": ["tip1", "tip2"],
          "suggestedResources": ["resource1"]
        }
      }

      Return ONLY this JSON object with no additional text or markdown.
    `;

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Clean and parse response
    const responseText = response.text().trim();
    const jsonStart = responseText.indexOf('{');
    const jsonEnd = responseText.lastIndexOf('}') + 1;
    const jsonString = responseText.slice(jsonStart, jsonEnd);

    return JSON.parse(jsonString).evaluation;
  } catch (error) {
    console.error("AI Evaluation Error:", error);
    throw new Error(`Evaluation failed: ${error.message}`);
  }
};

module.exports = {
  generateInterviewQuestions,
  evaluateInterviewAnswer
};