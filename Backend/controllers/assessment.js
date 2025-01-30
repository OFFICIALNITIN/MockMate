const generateQuestions = require("../services/aiservices");
const User = require("../models/User");
const Skill = require("../models/Skills");

const startAssessment = async (req, res) => {
  const { skillName, userId } = req.body;

  //Checking for existing assessment
  if (req.session.assessment?.skillName === skillName) {
    return res.status(200).json({
      message: "Resuming existing assessment",
      questions: req.session.assessment.questions,
      startTime: req.session.assessment.startTime,
    });
  }
  try {
    const skill = await Skill.findOne({ skillName: skillName });
    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    const questions = await generateQuestions(skillName);

    // Store questions in the session
    req.session.assessment = {
      skillName,
      questions: questions.map((q) => ({
        ...q,
        userAnswer: null,
      })),
      score: 0,
      startTime: Date.now(),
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
      startTime: req.session.assessment.startTime,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate assessment." });
  }
};

const submitAssessment = async (req, res) => {
  const { userAnswer, userId } = req.body;

  if (!req.session.assessment) {
    return res.status(400).json({ error: "No active assessment" });
  }

  const timeElapsed = Date.now() - req.session.assessment.startTime;
  if (timeElapsed > 900000) {
    req.session.destroy();
    return res.status(400).json({ error: "Assessment time expired" });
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
          "skills.$[elem].score": percentage.toFixed(2),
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
};

const checkStatus = (req, res) => {
  if (req.session.assessment) {
    res.json({
      active: true,
      skillName: req.session.assessment.skillName,
      startTime: req.session.assessment.startTime,
    });
  } else {
    res.json({ active: false });
  }
};

module.exports = {
  startAssessment,
  submitAssessment,
  checkStatus,
};
