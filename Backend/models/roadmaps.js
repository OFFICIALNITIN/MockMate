const mongoose = require('mongoose');


// subtopics schema 
const TaskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  isCompleted: { type: Boolean, default: false },
  // deadline: { type: Date },
  resources: [{ type: String }],
});

// milestones schema //  subsskills schema 
const MilestoneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  tasks: [TaskSchema],
  isCompleted: { type: Boolean, default: false },
});



const RoadmapSchema = new mongoose.Schema({

  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  milestones: [MilestoneSchema],
  progress: { type: Number, default: 0 }, // Auto-calculated percentage
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },

});

const Roadmap = mongoose.model('Roadmap', RoadmapSchema);
module.exports = Roadmap;
