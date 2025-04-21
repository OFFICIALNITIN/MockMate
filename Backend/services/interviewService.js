const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateInterviewQuestions = async (skillName, skillScore, interviewType) => {
  try {
    const friendPrompt = `
      Generate a friendly peer-to-peer interview scenario for ${skillName}.
      User Skill Level: ${skillScore}/100

      STRICTLY follow these rules:
      1. Return ONLY JSON, no other text or markdown
      2. Format for each question:
      {
        "question": "Question text?",
        "type": "technical/behavioral",
        "expectedAnswer": "3-4 line ideal answer",
        "keyPoints": ["key point 1", "key point 2"],
        "followUpQuestion": "Natural follow-up question",
        "difficulty": "Easy/Medium/Hard"
      }
      3. Generate exactly 5 questions
      4. Difficulty should progress from Easy to Hard

      Example of valid output:
      [
        {
          "question": "How would you explain closures in JavaScript?",
          "type": "technical",
          "expectedAnswer": "Closures are functions that remember...",
          "keyPoints": ["Lexical scope", "Memory management"],
          "followUpQuestion": "Can you give a practical example?",
          "difficulty": "Medium"
        }
      ]
    `;

    const professionalPrompt = `
      Generate professional technical interview questions for ${skillName}.
      User Skill Level: ${skillScore}/100
      Interview Type: ${interviewType}

      STRICTLY follow these rules:
      1. Return ONLY JSON, no other text or markdown
      2. Format for each question:
      {
        "question": "Question text?",
        "difficulty": "Easy/Medium/Hard",
        "concept": "Specific concept tested",
      }
      3. Generate exactly 5 questions
      4. Match difficulty to skill level

      Example of valid output:
      [
        {
          "question": "What is a closure in JavaScript?",
          "difficulty": "Medium",
          "concept": "Closures",
        }
      ]
    `;

    const prompt = interviewType === 'friend' ? friendPrompt : professionalPrompt;
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().trim();

    // More robust JSON cleaning
    const cleanJsonString = responseText
      // Remove markdown code blocks
      .replace(/```json/g, '')
      .replace(/```/g, '')
      // Remove any text before first [ or {
      .replace(/^[^\[{]*/, '')
      // Remove any text after last ] or }
      .replace(/[^\]}]*$/, '');

    try {
      const questions = JSON.parse(cleanJsonString);

      if (!Array.isArray(questions) || questions.length !== 5) {
        throw new Error("AI did not return exactly 5 questions in array format");
      }

      return questions;
    } catch (parseError) {
      console.error("JSON Parsing Failed:", {
        originalResponse: responseText,
        cleanedJson: cleanJsonString,
        error: parseError.message
      });
      throw new Error(`Failed to parse AI response. Please try again. Error: ${parseError.message}`);
    }
  } catch (error) {
    console.error("Question Generation Error:", {
      skillName,
      skillScore,
      interviewType,
      error: error.message,
      stack: error.stack
    });
    throw new Error(`Question generation failed: ${error.message}`);
  }
};

const evaluateFullInterview = async (interviewData) => {
  try {
    const isFriendMode = interviewData.interviewType === 'friend';
    
    const prompt = `
      Evaluate this ${isFriendMode ? 'peer practice' : 'technical'} interview.
      Skill: ${interviewData.skill}
      Skill Level: ${interviewData.skillScore}/100
      
      Questions and Answers:
      ${JSON.stringify(interviewData.qaList, null, 2)}
      
      Provide evaluation in STRICT JSON format:
      {
        "overallScore": 0-100,
        "feedback": "Concise overall feedback",
        ${
          isFriendMode 
            ? `"keyPointsCovered": ["list", "of", "covered", "points"],
              "keyPointsMissed": ["list", "of", "missed", "points"],
              "followUpSuggestions": ["suggested", "follow", "ups"]`
            : `"technicalAccuracy": 0-100,
               "problemSolvingScore": 0-100,
               "improvementAreas": ["list", "of", "areas"]`
        },
        "detailedFeedback": [
          {
          detailedFeedback": [
           {
             "question": "Question text",
             "userAnswer": "Answer user gave",
             "correctAnswer": "Correct answer",
             "score": 0-100,
             "accuracy": "Assessment of this answer",
             "improvementTips": ["tip1", "tip2"]
             "assessment": "Question-specific feedback",
             "score": 0-100
           }
         ],
         "finalSuggestions": ["Overall tip 1", "Overall tip 2"]
        ]
      }
      
      Return ONLY this JSON object with no additional text.
    `;

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().trim();

    try {
      const jsonStart = responseText.indexOf('{');
      const jsonEnd = responseText.lastIndexOf('}') + 1;
      const jsonString = responseText.slice(jsonStart, jsonEnd);
      
      const evaluation = JSON.parse(jsonString);
      
      // Validate evaluation structure
      const requiredFields = [
        'overallScore', 
        'feedback', 
        'detailedFeedback',
        ...(isFriendMode 
          ? ['keyPointsCovered', 'keyPointsMissed'] 
          : ['technicalAccuracy', 'problemSolvingScore'])
      ];
      
      requiredFields.forEach(field => {
        if (!(field in evaluation)) {
          throw new Error(`Evaluation missing required field: ${field}`);
        }
      });
      
      return evaluation;
      
    } catch (parseError) {
      console.error("Failed to parse evaluation:", {
        responseText,
        error: parseError.message
      });
      throw new Error(`Failed to parse evaluation: ${parseError.message}`);
    }
    
  } catch (error) {
    console.error("Interview Evaluation Failed:", {
      interviewData,
      error: error.message,
      stack: error.stack
    });
    throw new Error(`Evaluation failed: ${error.message}`);
  }
};

module.exports = {
  generateInterviewQuestions,
  evaluateFullInterview
};