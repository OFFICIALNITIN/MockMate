const User = require("../models/User");
const Skill = require("../models/Skills");

const updateUserInfo = async (req, res) => {
  const { userId, college, year, branch, fullName, email, skills, role } =
    req.body;
  console.log(req.body);
  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const skillIds = await Promise.all(
      skills.map(async (skillName) => {
        const skill = await Skill.findOne({ skillName });
        return skill ? skill._id.toString() : null;
      })
    );

    const validSkills = skillIds.filter((id) => id !== null);

    const updatedSkills = [...user.skills];
    validSkills.forEach((skillId) => {
      if (!updatedSkills.some((s) => s.skill.toString() === skillId)) {
        updatedSkills.push({
          skill: skillId,
          level: "Beginner",
          progress: 0,
          score: 0,
        });
      }
    });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name: fullName,
        email,
        college,
        year,
        branch,
        role,
        skills: updatedSkills,
        isProfileSetup: true,
        skillCount: updatedSkills.length,
      },

      { new: true }
    ).populate("skills.skill");

    res.status(200).json({ message: "User updated successfully", updatedUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOnlineStatus = async (req, res) => {
  try {
    const { isOnline, peerId } = req.body;
    const userId = req.user.id;

    const user = await User.findByIdAndUpdate(
      userId,
      { isOnline, peerId },
      { new: true }
    );

    res.json({ 
      message: "Status updated successfully",
      isOnline: user.isOnline,
      peerId: user.peerId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addFriend = async (req, res) => {
  try {
    const { friendId } = req.body;
    const userId = req.user.id;

    // Check if friend exists
    const friend = await User.findById(friendId);
    if (!friend) {
      return res.status(404).json({ error: "Friend not found" });
    }

    // Add friend to both users' friend lists
    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { friends: friendId } }
    );

    await User.findByIdAndUpdate(
      friendId,
      { $addToSet: { friends: userId } }
    );

    res.json({ message: "Friend added successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFriends = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId)
      .populate("friends", "username profileImage isOnline peerId");

    res.json(user.friends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add these to your module.exports
module.exports = {
  updateUserInfo,
  updateOnlineStatus,
  addFriend,
  getFriends,
};


