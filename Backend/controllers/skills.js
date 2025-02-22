const User = require("../models/User");

const getSkills = async (req, res) => {
  const { userId } = req.params;
  console.log(req);
  try {
    const user = await User.findById(userId).populate(
      "skills.skill",
      "skillName"
    );

    if (!user) return res.status(404).json({ error: "User does not exist!" });

    const skills = user.skills.map(({ skill, level, progress, score }) => ({
      skillId: skill._id,
      skillName: skill.skillName,
      level,
      progress,
      score,
    }));

    res.status(200).json({ skills });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const removeSkill = async (req, res) => {
  try {
    const { userId } = req.params;
    const { skillId } = req.query;
    console.log(skillId, userId);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { skills: { skill: skillId } } },
      { new: true }
    );

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    return res.status(200).json({
      message: "Skill removed successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error removing skill", error);
    return res.status(500).json({ message: "Inter Server Error" });
  }
};

module.exports = { getSkills, removeSkill };
