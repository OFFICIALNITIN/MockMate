const mongoose = require("mongoose");
const UserProgress = require("../models/UserProgress");

const userProgressData = [
  // Software Engineer Progress
  {
    user_id: "679ba769d641db6b58ac1ebe", // nitinJ
    role_id: "678a5e44d7b8b70516c661fb", // Software Engineer role
    skill_id: "678a5e44d7b8b70516c661f5", // Data Structures
    status: "completed",
    score: 85,
  },
  {
    user_id: "679ba769d641db6b58ac1ebe",
    role_id: "678a5e44d7b8b70516c661fb",
    skill_id: "678a5e44d7b8b70516c661ee", // Node.js
    status: "in progress",
    score: 60,
  },
  {
    user_id: "679ba769d641db6b58ac1ebe",
    role_id: "678a5e44d7b8b70516c661fb",
    skill_id: "678a5e44d7b8b70516c661f2", // MongoDB
    status: "not started",
    score: 0,
  },
];

const seedUserProgress = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://mockmate:mockmate_admin147@mockmate.b1apy.mongodb.net/?retryWrites=true&w=majority&appName=mockmate",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    await UserProgress.deleteMany({});
    await UserProgress.insertMany(userProgressData);

    console.log("User progress data seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding user progress data:", error);
    process.exit(1);
  }
};

seedUserProgress();
