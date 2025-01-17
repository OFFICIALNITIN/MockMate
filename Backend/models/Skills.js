const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    skillName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ["Technical", "Soft Skill", "Management"],
      default: "Technical",
    },
    description: {
      type: String,
      trim: true,
    },
    roles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
      },
    ],
    popularity: {
      type: Number,
      default: 0,
    },
    difficultyLevel: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

const Skill = mongoose.model("Skill", skillSchema);

module.exports = Skill;
