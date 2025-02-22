const mongoose = require("mongoose");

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
      match: [/.+@.+\..+/, "Please enter a valid email address"], // Validation
    },
    name: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      default: "",
    },
    college: {
      type: String,
      default: "",
    },
    year: {
      type: String,
      default: "",
    },
    branch: {
      type: String,
      default: "",
    },
    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
    },
    profileImage: {
      type: String,
      default: "",
    },
    skills: [
      {
        skill: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Skill",
          required: true,
        },
        level: {
          type: String,
          enum: ["Beginner", "Intermediate", "Advanced"],
          default: "Beginner",
        },
        progress: {
          type: Number,
          default: 0,
        },
        score: {
          type: Number,
          default: 0,
        },
      },
    ],
    skillCount: {
      type: Number,
      default: 0,
    },
    isProfileSetup: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

userSchema.pre("save", function (next) {
  this.skillCount = this.skills.lengthl;
  next();
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

module.exports = User;
