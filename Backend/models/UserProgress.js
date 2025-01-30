const mongoose = require("mongoose");

const userProgressSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Reference to the Users Table
    required: true,
  },
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role",
  },
  skill_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Skill", // Reference to the Skills Table
    required: true,
  },
  status: {
    type: String,
    enum: ["not started", "in progress", "completed"],
    default: "not started",
  },
  score: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("UserProgress", userProgressSchema);
