const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    roleName: {
      type: String,
      required: true,
      unique: true,
      enum: [
        "Software Engineer",
        "Data Scientist",
        "AI Engineer",
        "Frontend Developer",
        "Backend Developers",
        "DevOps Engineer",
      ],
    },
    recommendedSkills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Skill",
      },
    ],
  },
  { timestamps: true }
);

const Role = mongoose.model("Role", roleSchema);

module.exports = Role;
