const mongoose = require("mongoose");
const Skill = require("./models/Skills");
const Role = require("./models/role");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

mongoose.connection.once("open", () => {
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
        }

        skillDocs.push(skill._id);
      }

      let role = await Role.findOne({ roleName });
      if (!role) {
        role = await Role.create({
          roleName,
          recommendedSkills: skillDocs,
        });
      }
    }
    mongoose.connection.close();
  } catch (error) {
    mongoose.connection.close();
  }
}
