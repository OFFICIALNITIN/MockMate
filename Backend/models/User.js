const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true, // Removes extra spaces
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/.+@.+\..+/, 'Please enter a valid email address'], // Validation
    },
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['user', 'admin', 'moderator'], // Example roles
      default: 'user',
    },
    skills: [
      {
        skillName: { type: String, required: true }, // Name of the skill
        level: {
          type: String,
          enum: ['Beginner', 'Intermediate', 'Advanced'], // Skill levels
          default: 'Beginner',
        },
      },
    ],
    skillCount: {
      type: Number,
      default: 0, // Automatically updated based on the skills array
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

const User = mongoose.model('User', userSchema);

module.exports = User;
