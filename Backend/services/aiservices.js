const { GoogleGenerativeAI, SchemaType } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateQuestions = async (skillName) => {
  try {
    const prompt = `
      Generate 9 multiple-choice questions for the skill "${skillName}":
      - 3 Easy
      - 3 Medium
      - 3 Hard
      
      For each question:
      - Provide a clear and concise question. 
      - Include 4 unique and plausible answer options related to the topic.
      - Clearly indicate the correct answer from the options.

      Format:
      [
        {
          "level": "Easy/Medium/Hard",
          "questionText": "Question?",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "correctOption": "Correct Answer"
        }
      ]
        
    `;

    // Schema Definition
    const schema = {
      description:
        "An array of multiple-choice questions with difficulty levels",
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          level: {
            type: SchemaType.STRING,
            enum: ["Easy", "Medium", "Hard"],
            nullable: false,
          },
          questionText: { type: SchemaType.STRING, nullable: false },
          options: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            nullable: false,
          },
          correctOption: { type: SchemaType.STRING, nullable: false },
        },
        required: ["level", "questionText", "options", "correctOption"],
      },
    };

    // Model Configuration with Schema
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const result = await model.generateContent(prompt);

    console.log(result.response.text()); // Debug: Check the raw output

    const questions = JSON.parse(result.response.text()); // Ensure correct JSON parsing

    return questions;
  } catch (error) {
    console.error("Error generating questions:", error.message);
    throw new Error("Failed to generate questions.");
  }
};

module.exports = generateQuestions;
