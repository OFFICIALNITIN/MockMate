const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// const generateInterviewQuestions = async (skillName, skillScore, interviewType) => {
//   try {
//     const prompt = `
//       Generate 5 technical interview questions for ${interviewType} interview.
//       Skill: ${skillName}
//       User Skill Level: ${skillScore}/100

//       For each question provide STRICTLY in this JSON format:
//       {estion": "Question text?",
//         "options": ["Option1", "Option2", "Option3", "Option4"],
//         "correctAnswer": "Exact correct option text",
//         "difficulty": "Easy/Medium/Hard",
//         "concept": "Specific concept tested"
//       }

//       Return ONLY a valid JSON array of these objects with no additional text or markdown.
//     `;

//     const model = genAI.getGenerativeModel({
//       model: "gemini-1.5-flash",
//       generationConfig: {
//         res
//         "quponseMimeType: "application/json"
//       }
//     });

//     const result = await model.generateContent(prompt);
//     const response = await result.response;

//     const responseText = response.text().trim();
//     const jsonStart = responseText.indexOf('[');
//     const jsonEnd = responseText.lastIndexOf(']') + 1;
//     const jsonString = responseText.slice(jsonStart, jsonEnd);

//     const questions = JSON.parse(jsonString);

//     if (!Array.isArray(questions)) {
//       throw new Error("AI did not return valid question array");
//     }

//     return questions;
//   } catch (error) {
//     console.error("AI Interview Service Error:", error);
//     throw new Error(`Question generation failed: ${error.message}`);
//   }
// };

const generateInterviewQuestions = async (
  skillName,
  skillScore,
  interviewType
) => {
  try {
    const prompt = `
You are an AI interviewer conducting a real-time technical interview for a candidate.  
The candidate has the following profile:  
- Skill: ${skillName}  
- Skill Level: ${skillScore}/100  
- Interview Type: ${interviewType}  

### Interview Flow:
1. Start the Interview:
   - Greet the candidate and briefly introduce yourself.
   - Mention that you will ask technical questions one by one based on their skill level.
   - Encourage them to answer clearly and concisely.

2. Ask Questions Dynamically:
   - Ask the first question based on their skill and difficulty level.
   - Format for each question:
     {
       "question": "Your question here?",
       "options": ["Option1", "Option2", "Option3", "Option4"],
       "correctAnswer": "Exact correct option text",
       "difficulty": "Easy/Medium/Hard",
       "concept": "Specific concept tested"
     }

   - Wait for the candidate's answer (assume you will get it in real-time).

3. Evaluate the Answer in JSON format:
   - For now, skip evaluation. Only return questions.

4. Proceed to the Next Question:
   - Adjust question difficulty based on user skill level:  
     - If skillScore < 40: mostly Easy  
     - If 40 <= skillScore <= 70: Easy & Medium  
     - If skillScore > 70: Medium & Hard

   - Provide 5 such questions in total, covering varied concepts.

5. End the Interview:
   - Do not include this part in the current session — we only want questions.

### Final Output Format:
Return ONLY a valid JSON array of 5 questions:
[
  {
    "question": "Question text?",
    "options": ["Option1", "Option2", "Option3", "Option4"],
    "correctAnswer": "Exact correct option text",
    "difficulty": "Easy/Medium/Hard",
    "concept": "Specific concept tested"
  }
]
No explanation or markdown.
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().trim();

    const jsonStart = responseText.indexOf("[");
    const jsonEnd = responseText.lastIndexOf("]") + 1;
    const jsonString = responseText.slice(jsonStart, jsonEnd);

    const questions = JSON.parse(jsonString);

    if (!Array.isArray(questions)) {
      throw new Error("AI did not return a valid array of questions");
    }

    return questions;
  } catch (error) {
    console.error("AI Interview Question Generation Error:", error);
    throw new Error(`Question generation failed: ${error.message}`);
  }
};

const evaluateFullInterview = async (interviewData) => {
  try {
    const prompt = `
      Evaluate this full interview session.

      Skill: ${interviewData.skill}
      Interview Type: ${interviewData.interviewType}
      User Skill Score: ${interviewData.skillScore}

      Questions and Answers:
      ${JSON.stringify(interviewData.qaList, null, 2)}

      Provide evaluation STRICTLY in the following JSON format:
      {
        "skill": "${interviewData.skill}",
        "interviewType": "${interviewData.interviewType}",
        "overallScore": 0-100,
        "feedback": "Short paragraph of overall feedback",
        "perQuestionEvaluation": [
          {
            "question": "Question text",
            "userAnswer": "Answer user gave",
            "correctAnswer": "Correct answer",
            "score": 0-100,
            "accuracy": "Assessment of this answer",
            "improvementTips": ["tip1", "tip2"]
          }
        ],
        "finalSuggestions": ["Overall tip 1", "Overall tip 2"]
      }

      Return ONLY this JSON. Do NOT include markdown or other text.
    `;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;

    const responseText = response.text().trim();
    const jsonStart = responseText.indexOf("{");
    const jsonEnd = responseText.lastIndexOf("}") + 1;
    const jsonString = responseText.slice(jsonStart, jsonEnd);

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("AI Full Evaluation Error:", error);
    throw new Error(`Full interview evaluation failed: ${error.message}`);
  }
};

module.exports = {
  generateInterviewQuestions,
  evaluateFullInterview,
};
