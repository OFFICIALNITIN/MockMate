const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Reference to the User model
      required: true,
    },
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill', // Reference to the Skill model
      required: true,
    },
    questions: [
      {
        questionText: {
          type: String,
          required: true,
        },
        options: {
          type: [String], // Array of options for MCQs
          required: true,
        },
        answer: {
          type: String, // Correct answer
          required: true,
        },
        userAnswer: {
          type: String, // User's selected answer
        },
      },
    ],
    score: {
      type: Number, // To store the user's score
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Assessment', assessmentSchema);
