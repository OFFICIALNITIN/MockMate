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

    // Validate input
    if (!userId || !skillId) {
      return res.status(400).json({ 
        success: false,
        error: "userId and skillId are required" 
      });
    }

    // Fetch user with populated skills
    const user = await User.findById(userId)
      .populate("skills.skill")
      .populate("role");
    if (!user) {
      return res.status(404).json({ 
        success: false,
        error: "User not found" 
      });
    }

    // Find the user's skill they want to match on
    const userSkill = user.skills.find(
      (s) => s.skill && s.skill._id.toString() === skillId
    );
    if (!userSkill) {
      return res.status(404).json({ 
        success: false,
        error: "Skill not found in user profile" 
      });
    }

    // Get all of user's skills in simplified format
    const userSkills = user.skills.map(skill => ({
      id: skill.skill._id,
      name: skill.skill.skillName,
      score: skill.score,
      level: skill.level
    }));

    // Find potential peers (same logic as before)
    const allPeers = await User.find({
      _id: { $ne: userId },
      "skills.skill": userSkill.skill._id,
      "skills.score": {
        $gte: userSkill.score - 45,
        $lte: userSkill.score + 45,
      },
    })
    .select("username profileImage skills peerId")
    .populate("skills.skill")
    .lean();

    if (allPeers.length === 0) {
      return res.status(404).json({ 
        success: false,
        error: "No suitable peers found",
        yourSkills: userSkills // Still return user's skills even if no peers found
      });
    }

    // Process peers (same logic as before)
    const peersByLevel = {
      sameLevel: [],
      higherLevel: [],
      lowerLevel: []
    };

    allPeers.forEach(peer => {
      const peerSkill = peer.skills.find(
        s => s.skill._id.toString() === skillId
      );
      
      const peerData = {
        id: peer._id,
        username: peer.username,
        profileImage: peer.profileImage,
        skill: {
          score: peerSkill.score,
          level: peerSkill.level,
          difference: Math.abs(peerSkill.score - userSkill.score),
          name: peerSkill.skill.skillName
        },
        // Include peer's other skills too
        otherSkills: peer.skills
          .filter(s => s.skill._id.toString() !== skillId)
          .map(s => ({
            id: s.skill._id,
            name: s.skill.skillName,
            score: s.score,
            level: s.level
          }))
      };

      // Categorize as before
      if (peerSkill.level === userSkill.level) {
        peersByLevel.sameLevel.push(peerData);
      } else if (
        (userSkill.level === 'Beginner' && peerSkill.level === 'Intermediate') ||
        (userSkill.level === 'Intermediate' && peerSkill.level === 'Advanced')
      ) {
        peersByLevel.higherLevel.push(peerData);
      } else {
        peersByLevel.lowerLevel.push(peerData);
      }
    });

    // Select peers (same logic as before)
    const selectedPeers = [
      ...peersByLevel.sameLevel.slice(0, 1),
      ...peersByLevel.higherLevel.slice(0, 1),
      ...peersByLevel.lowerLevel.slice(0, 1)
    ].filter(Boolean);

    if (selectedPeers.length < 3) {
      const remainingPeers = [
        ...peersByLevel.sameLevel.slice(1),
        ...peersByLevel.higherLevel.slice(1),
        ...peersByLevel.lowerLevel.slice(1)
      ].sort((a, b) => a.skill.difference - b.skill.difference);
      
      selectedPeers.push(...remainingPeers.slice(0, 3 - selectedPeers.length));
    }

    res.json({
      success: true,
      peers: selectedPeers,
      yourSkills: userSkills, // Now includes all of user's skills
      currentSkill: {
        id: skillId,
        name: userSkill.skill.skillName,
        score: userSkill.score,
        level: userSkill.level
      },
      matchingInfo: {
        scoreRange: `${userSkill.score - 45} to ${userSkill.score + 45}`,
        totalAvailablePeers: allPeers.length
      }
    });

  } catch (error) {
    console.error("Error in findPeer:", error);
    res.status(500).json({ 
      success: false, 
      error: "Internal server error",
      details: error.message 
    });
  }
};



// request

// ✅ Export updated controllers
module.exports = {
  generateQuestions,
  evaluateFullInterviewController,
  findPeer,
};
