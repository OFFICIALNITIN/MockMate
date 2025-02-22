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

module.exports = { updateUserInfo };
