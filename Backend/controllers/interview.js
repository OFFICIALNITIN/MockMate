const {
    generateInterviewQuestions,
    evaluateInterviewAnswer
  } = require("../services/interviewService");
  const User = require("../models/User");
  
  const generateQuestions = async (req, res) => {
    try {
      const { userId, skillId, interviewType } = req.body; // Now getting userId from body
  
      const user = await User.findById(userId).populate("skills.skill");
      const skill = user.skills.find(s => s.skill._id.toString() === skillId);
  
      if (!skill) {
        return res.status(404).json({ error: "Skill not found" });
      }
  
      const questions = await generateInterviewQuestions(
        skill.skill.skillName,
        skill.score,
        interviewType
      );
  
      res.json({
        success: true,
        skill: skill.skill.skillName,
        skillScore: skill.score,
        questions
      });
    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
  };
  
  const evaluateAnswer = async (req, res) => {
    try {
      const { userId, question, userAnswer, skillId } = req.body;
  
      const user = await User.findById(userId).populate("skills.skill");
      const skill = user.skills.find(s => s.skill._id.toString() === skillId);
  
      if (!skill) {
        return res.status(404).json({ error: "Skill not found" });
      }
  
      const evaluation = await evaluateInterviewAnswer(
        question,
        userAnswer,
        skill.skill.skillName,
        skill.score
      );
  
      res.json({
        success: true,
        evaluation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };
  
  module.exports = {
    generateQuestions,
    evaluateAnswer
  };