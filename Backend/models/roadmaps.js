// Roadmap Schema
const mongoose = require("mongoose");

const roadmapSchema = new mongoose.Schema({
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Role',
    required: true
  },
  skill_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill',
    required: true
  },
  step_name: {
    type: String,
    required: true
  },
  step_description: {
    type: String,
    required: true
  },
  topics: {  // New array of topics for each step
    type: [{
      name: String,
      description: String,
      resources: [String],
      order: Number
    }],
    required: true
  },
  step_order: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Roadmap', roadmapSchema);