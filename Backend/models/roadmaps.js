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
  topics: {
    type: [{
      name: String,
      description: String,
      resources: [String],
      order: Number,
      isCompleted: {  // Add this new field
        type: Boolean,
        default: false
      }
    }],
    required: true
  },
  progress: {
    type: Number,
    default: 0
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