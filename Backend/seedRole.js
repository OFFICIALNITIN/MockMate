const mongoose = require("mongoose");
const Skill = require("./models/Skills");
const Role = require("./models/role");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  seedRoles();
});

const skillData = {
  "Software Engineer": [
    "JavaScript",
    "Node.js",
    "MongoDB",
    "Data Structures",
    "Algorithms",
  ],
  "Data Scientist": [
    "Python",
    "Machine Learning",
    "Data Analysis",
    "Statistics",
  ],
  "DevOps Engineer": ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
};

async function seedRoles() {
  try {
    for (const [roleName, skills] of Object.entries(skillData)) {
      const skillDocs = [];

      for (const skillName of skills) {
        let skill = await Skill.findOne({ skillName });

        if (!skill) {
          skill = await Skill.create({
            skillName,
            description: `${skillName} is a core skill for ${roleName}`,
          });
          console.log(`Created skill :${skillName}`);
        }

        skillDocs.push(skill._id);
      }

      let role = await Role.findOne({ roleName });
      if (!role) {
        role = await Role.create({
          roleName,
          recommendedSkills: skillDocs,
        });
        console.log(`Created role: ${roleName}`);
      } else {
        console.log(`Role already exists: ${roleName}`);
      }
    }
    console.log("✅ Seeding completed successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error seeding roles and skills:", error);
    mongoose.connection.close();
  }
}
