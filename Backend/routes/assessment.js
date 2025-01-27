const express = require("express");
const generateQuestions = require("../services/aiservices");
const User = require("../models/User");
const Skill = require("../models/Skills");

const router = express.Router();

//Start AI-Based Assessment
router.post("/start", async (req, res) => {
  const { skillName, userId } = req.body;
  console.log(req.body);

  try {
    const skill = await Skill.findOne({ skillName: skillName });

    console.log(skill);
    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    const user = await User.findById(userId);
    if (user.skills.some((s) => s.skill.toString() === skill._id.toString())) {
      return res.status(400).json({ error: "Skill already added to user." });
    }

    const questions = await generateQuestions(skillName);
    console.log(questions);

    //Store questions in the session
    req.session.assessment = {
      skillName,
      questions: questions.map((q) => ({
        ...q,
        userAnswer: null,
      })),
      score: 0,
    };

    await User.findByIdAndUpdate(
      userId,
      {
        $addToSet: {
          skills: { skill: skill._id },
        },
      },
      { new: true }
    );

    res.status(201).json({
      message: "Assessment started",
      questions: questions.map((q) => ({
        difficulty: q.level,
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

  const { questions, skillName } = req.session.assessment;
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
    const skill = await Skill.findOne({ skillName: skillName });

    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          "skills.$[elem].level": level,
        },
      },
      {
        arrayFilters: [{ "elem.skill": skill._id }],
        new: true,
      }
    );
    res.status(200).json({
      message: "Assessment completed.",
      score: percentage.toFixed(2),
      skillLevel: `${skillName} - ${level}`,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update user skill level." });
  }

  // Clear session after assessment
  req.session.destroy();
});

module.exports = router;
