const Role = require("../models/role");
const User = require("../models/User");

// Controller for fetching all roles
const getRoles = async (req, res) => {
  try {
    const roles = await Role.find();
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch roles" });
  }
};

// Controller for selecting a role
const selectRole = async (req, res) => {
  const { userId, roleId } = req.body;

  try {
    const role = await Role.findById(roleId).populate(
      "recommendedSkills",
      "skillName"
    );
    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }

    await User.findByIdAndUpdate(userId, {
      $set: {
        role: roleId,
      },
    });

    const skills = role.recommendedSkills.map((skill) => skill.skillName);
    const roleName = role.roleName;

    res.status(200).json({ message: "Role selected", skills, roleName });
  } catch (error) {
    res.status(500).json({ error: "Failed to select role" });
  }
};

module.exports = {
  getRoles,
  selectRole,
};
