const {
  generateInterviewQuestions,
  evaluateFullInterview,
} = require("../services/interviewService");
const User = require("../models/User");

const generateQuestions = async (req, res) => {
  try {
    const { userId, skillId, interviewType } = req.body;

    const user = await User.findById(userId).populate("skills.skill");
    const skill = user.skills.find((s) => s.skill._id.toString() === skillId);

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
      questions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const evaluateFullInterviewController = async (req, res) => {
  try {
    const { userId, skillId, interviewType, qaList } = req.body;

    const user = await User.findById(userId).populate("skills.skill");
    const skill = user.skills.find((s) => s.skill._id.toString() === skillId);

    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    const evaluation = await evaluateFullInterview({
      skill: skill.skill.skillName,
      skillScore: skill.score,
      interviewType,
      qaList,
    });

    res.json({
      success: true,
      evaluation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const findPeer = async (req, res) => {
  try {
    const { userId, skillId } = req.body;

    // Fetch user and populate skills with their skill details
    const user = await User.findById(userId).populate("skills.skill");
    if (!user) return res.status(404).json({ error: "User not found" });

    // Find the skill object in the user's skills array that matches the skillId
    const userSkill = user.skills.find(
      (s) => s.skill && s.skill._id.toString() === skillId
    );
    if (!userSkill)
      return res.status(404).json({ error: "Skill not found in user profile" });

    // Find potential peers based on the skill and score range (±5)
    const peers = await User.find({
      _id: { $ne: userId },
      "skills.skill": userSkill.skill._id,
      "skills.score": {
        $gte: userSkill.score - 15,
        $lte: userSkill.score + 15,
      },
    })
      .select("username profileImage skills")
      .limit(5)
      .populate("skills.skill");

    // If no peers found
    if (peers.length === 0) {
      return res.status(404).json({ error: "No suitable peers found" });
    }

    // Find the closest peer by score
    const matchedPeer = peers.reduce(
      (closest, peer) => {
        const peerSkill = peer.skills.find(
          (s) => s.skill && s.skill._id.toString() === skillId
        );
        if (!peerSkill) return closest;

        const diff = Math.abs(peerSkill.score - userSkill.score);
        return diff < closest.diff ? { peer, diff } : closest;
      },
      { peer: null, diff: Infinity }
    ).peer;

    // If no closest peer found
    if (!matchedPeer) {
      return res.status(404).json({ error: "No matching peer found" });
    }

    const matchedPeerSkill = matchedPeer.skills.find(
      (s) => s.skill._id.toString() === skillId
    );

    res.json({
      success: true,
      peer: {
        id: matchedPeer._id,
        username: matchedPeer.username,
        skillScore: matchedPeerSkill.score,
        level: matchedPeerSkill.level,
      },
      yourSkillScore: userSkill.score,
      yourLevel: userSkill.level,
    });
  } catch (error) {
    console.error("Error in findPeer:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};



// request

// ✅ Export updated controllers
module.exports = {
  generateQuestions,
  evaluateFullInterviewController,
  findPeer,
};
