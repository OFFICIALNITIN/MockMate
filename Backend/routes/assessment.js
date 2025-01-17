const express = require("express");
const generateQuestions = require("../services/aiservices");
const User = require("../models/user");

const router = express.Router();

//Start AI-Based Assessment
router.post("/start", async (req, res) => {
  const { skillname } = req.body;

  try {
    const questions = await generateQuestions(skillname);
    console.log(questions);

    //Store questions in the session
    req.session.assessment = {
      skillname,
      questions: questions.map((q) => ({
        ...q,
        userAnswer: null,
      })),
      score: 0,
    };

    res.status(201).json({
      message: "Assessment started",
      questions: questions.map((q) => ({
        difficulty: q.difficulty,
        questionText: q.questionText,
        options: q.options,
      })),
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate assessment." });
  }
});

router.post("/submit", async (req, res) => {
  const { userAnswer, userId } = req.body;

  if (!req.session.assessment) {
    return res.status(400).json({ error: "No active assessment" });
  }

  const { questions, skillname } = req.session.assessment;
  let totalScore = 0;
  let maxScore = 0;

  questions.forEach((q, index) => {
    let weight =
      q.difficulty === "Easy" ? 1 : q.difficulty === "Medium" ? 2 : 3;
    maxScore += weight;

    if (q.correctOption === userAnswer[index]) {
      totalScore += weight;
    }

    q.userAnswer = userAnswer[index];
  });

  const percentage = (totalScore / maxScore) * 100;
  let level;

  if (percentage >= 80) {
    level = `Advanced`;
  } else if (percentage >= 51) {
    level = `Intermediate`;
  } else {
    level = `Beginner`;
  }

  try {
    await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          "skills.$[elem].level": level,
        },
      },
      {
        arrayFilters: [{ "elem.skillname": skillname }],
        upsert: true,
        new: true,
      }
    );

    await User.findByIdAndUpdate(userId, {
      $addToSet: {
        skills: { skillname: skillname, level: level },
      },
    });
    res.status(200).json({
      message: "Assessment completed.",
      score: percentage.toFixed(2),
      skillLevel: `${skillname} - ${level}`,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update user skill level." });
  }

  // Clear session after assessment
  req.session.destroy();
});

module.exports = router;
