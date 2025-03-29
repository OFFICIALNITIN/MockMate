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

  const findPeer = async (req, res) => {
    try {
      const { userId, skillId } = req.body; // Get from body instead of auth
  
      // 1. Get requesting user's data
      const user = await User.findById(userId).populate("skills.skill");
      if (!user) return res.status(404).json({ error: "User not found" });
  
      // 2. Find the specific skill
      const userSkill = user.skills.find(s => s.skill._id.toString() === skillId);
      if (!userSkill) return res.status(404).json({ error: "Skill not found" });
  
      // 3. Find compatible peers (similar skill level ±10 points)
      const peers = await User.find({
        _id: { $ne: userId }, // Exclude self
        "skills.skill": userSkill.skill._id,
        "skills.score": { 
          $gte: userSkill.score - 10,
          $lte: userSkill.score + 10 
        },
        isOnline: true // Only online users
      })
      .select("username profileImage skills peerId")
      .limit(5);
  
      if (peers.length === 0) {
        return res.status(404).json({ error: "No suitable peers found" });
      }
  
      // 4. Select best matched peer (closest skill level)
      const matchedPeer = peers.reduce((closest, peer) => {
        const peerSkill = peer.skills.find(s => s.skill.equals(userSkill.skill._id));
        const currentDiff = Math.abs(peerSkill.score - userSkill.score);
        return currentDiff < closest.diff ? { peer, diff: currentDiff } : closest;
      }, { peer: null, diff: Infinity }).peer;
  
      res.json({
        success: true,
        peer: {
          id: matchedPeer._id,
          username: matchedPeer.username,
          profileImage: matchedPeer.profileImage,
          peerId: matchedPeer.peerId,
          skillScore: matchedPeer.skills.find(s => s.skill.equals(userSkill.skill._id)).score
        },
        yourSkillScore: userSkill.score
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };
  
  // Add to exports
  module.exports = {
    generateQuestions,
    evaluateAnswer,
    findPeer
  };
  
 