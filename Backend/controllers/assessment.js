const generateQuestions = require("../services/aiservices");
("../models/User");
const Skill = require("../models/Skills");
const User = require("../models/User");

const startAssessment = async (req, res) => {
  const { skillName, userId } = req.body;
  console.log(req.body);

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

    const existingUser = await User.findById(userId);
    const skillExists = existingUser.skills.some(
      (s) => s.skill.toString() === skill._id.toString()
    );

    if (!skillExists) {
      await User.findByIdAndUpdate(
        userId,
        {
          $push: {
            skills: {
              skill: skill._id.toString(),
              level: "Beginner",
              progress: 0,
              score: 0,
            },
          },
        },
        { new: true }
      );
    }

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
    console.log(error);
    res.status(500).json({ error: "Failed to generate assessment." });
  }
};

const submitAssessment = async (req, res) => {
  if (!req.session.assessment) {
    return res.status(400).json({ error: "No active assessment" });
  }

  const { userAnswer, userId } = req.body;
  const { questions, skillName, startTime } = req.session.assessment;
  const timeElapsed = Date.now() - startTime;
  const isTimeExpired = timeElapsed > 600000; // 15 minutes;

  // Auto Submission logic
  if (isTimeExpired) {
    try {
      let totalScore = 0;
      let maxScore = 0;

      // use stored answers if available, otherwise empty answers
      const answersToUse = userAnswer || Array(questions.length).fill(null);

      questions.forEach((q, index) => {
        const answer = answersToUse[index] || q.userAnswer;
        let weight =
          q.difficulty === "Easy" ? 1 : q.difficulty === "Medium" ? 2 : 3;
        maxScore += weight;

        if (q.correctOption === answer) {
          totalScore += weight;
        }
      });

      const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
      let level = calculateSkillLevel(percentage);

      await updateUserSkill(userId, skillName, level, percentage);

      res.status(200).json({
        message: "Assessment auto-submitted due to time expiration",
        score: percentage.toFixed(2),
        skillLevel: `${skillName} - ${level}`,
        timeExpired: true,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to auto-submit assessment" });
    } finally {
      req.session.destroy();
    }
    return;
  }

  //Regular submission logic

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
  let level = calculateSkillLevel(percentage);

  try {
    await updateUserSkill(userId, skillName, level, percentage);

    res.status(200).json({
      message: "Assessment completed.",
      score: percentage.toFixed(2),
      skillLevel: `${skillName} - ${level}`,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update user skill level." });
  } finally {
    // Clear session after assessment
    if (!isTimeExpired) {
      req.session.destroy();
    }
  }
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

// Helper functions
const calculateSkillLevel = (percentage) => {
  if (percentage >= 80) return "Advanced";
  if (percentage >= 51) return "Intermediate";
  return "Beginner";
};

const updateUserSkill = async (userId, skillName, level, percentage) => {
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ error: "User not found!" });

  const skill = await Skill.findOne({ skillName });
  if (!skill) return res.status(404).json({ error: "Skill not found!" });

  const existingSkill = user.skills.find(
    (s) => s.skill.toString() === skill._id.toString()
  );

  if (!existingSkill) {
    return await User.findByIdAndUpdate(
      userId,
      {
        $push: {
          skills: {
            skillId: skill._id.toString(),
            skillName: skill.skillName,
            level,
            progress: 0,
            score: percentage.toFixed(2),
          },
        },
      },
      { new: true }
    );
  } else {
    return User.findByIdAndUpdate(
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
  }
};

module.exports = {
  startAssessment,
  submitAssessment,
  checkStatus,
};
