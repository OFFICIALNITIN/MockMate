const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    skillName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    questions: [
      {
        level: {
          type: String,
          enum: ['Easy', 'Medium', 'Hard'], // Difficulty levels
          required: true,
        },
        questionText: {
          type: String,
          required: true,
        },
        options: {
          type: [String], // Array of options for MCQs
          validate: [arrayLimit, 'Options should have exactly 4 items'], // Ensure 4 options
        },
        correctOption: {
          type: Number, // Index of the correct option
          required: true,
        },
      },
    ],
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

function arrayLimit(val) {
  return val.length === 4; // Enforce exactly 4 options
}

const Skill = mongoose.model('Skill', skillSchema);

module.exports = Skill;
