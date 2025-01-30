const mongoose = require("mongoose");
const Roadmap = require("../models/roadmaps");

const roadmapData = [
  // Software Engineer Roadmap
  {
    role_id: "678a5e44d7b8b70516c661fb", // Software Engineer role ID
    skill_id: "678a5e44d7b8b70516c661ee", // Data Structures skill ID
    step_name: "Learn Node.js Basics",
    step_description:
      "Understand the Node.js runtime and its event-driven architecture.",
    step_order: 1,
  },
  {
    role_id: "678a5e44d7b8b70516c661fb",
    skill_id: "678a5e44d7b8b70516c661f2", // Node.js skill ID
    step_name: "Learn MongoDB",
    step_description:
      "Understand the Node.js runtime and its event-driven architecture.",
    step_order: 2,
  },
  {
    role_id: "678a5e44d7b8b70516c661fb",
    skill_id: "678a5e44d7b8b70516c661f5", // MongoDB skill ID
    step_name: "Learn DSA",
    step_description:
      "Understand the Node.js runtime and its event-driven architecture.",
    step_order: 3,
  },
];

const seedRoadmap = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://mockmate:mockmate_admin147@mockmate.b1apy.mongodb.net/?retryWrites=true&w=majority&appName=mockmate",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    await Roadmap.deleteMany({});
    await Roadmap.insertMany(roadmapData);

    console.log("Roadmap data seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding roadmap data:", error);
    process.exit(1);
  }
};

seedRoadmap();
