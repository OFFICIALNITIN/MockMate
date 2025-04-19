const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// MongoDB connection


// Define User and Skill Schemas
const userSchema = new mongoose.Schema({ skills: Array }, { strict: false });
const skillSchema = new mongoose.Schema({}, { strict: false });

const User = mongoose.model('User', userSchema);
const Skill = mongoose.model('Skill', skillSchema);

// Skill assignments
const skillAssignments = [
  {
    userId: "680386bdd5fc83e13774ece1", // js_expert
    skills: [
      { skillName: "JavaScript", level: "Advanced", progress: 95, score: 90 },
      { skillName: "React", level: "Advanced", progress: 85, score: 88 },
      { skillName: "Node.js", level: "Intermediate", progress: 80, score: 82 },
    ]
  },
  {
    userId: "680386bdd5fc83e13774ece3", // web_dev
    skills: [
      { skillName: "JavaScript", level: "Intermediate", progress: 75, score: 72 },
      { skillName: "React", level: "Intermediate", progress: 70, score: 68 },
    ]
  },
  {
    userId: "680386bdd5fc83e13774ece5", // coding_newbie
    skills: [
      { skillName: "JavaScript", level: "Beginner", progress: 60, score: 50 },
      { skillName: "Python", level: "Beginner", progress: 70, score: 65 },
    ]
  },
  {
    userId: "680386bdd5fc83e13774ece7", // senior_dev
    skills: [
      { skillName: "Node.js", level: "Advanced", progress: 90, score: 88 },
      { skillName: "React", level: "Advanced", progress: 92, score: 91 },
      { skillName: "Communication", level: "Advanced", progress: 85, score: 87 },
    ]
  },
  {
    userId: "680386bdd5fc83e13774ece9", // mid_level
    skills: [
      { skillName: "JavaScript", level: "Intermediate", progress: 78, score: 75 },
      { skillName: "Python", level: "Intermediate", progress: 74, score: 70 },
    ]
  },
  {
    userId: "680386bdd5fc83e13774eceb", // python_dev
    skills: [
      { skillName: "Python", level: "Advanced", progress: 90, score: 92 },
      { skillName: "Communication", level: "Intermediate", progress: 60, score: 55 },
    ]
  },
];

// Seeder function
const seedSkillsToUsers = async () => {

        await mongoose.connect(
          "mongodb+srv://mockmate:mockmate_admin147@mockmate.b1apy.mongodb.net/?retryWrites=true&w=majority&appName=mockmate"
        );
    
        console.log("Connected to MongoDB");
     
  try {
    for (const assignment of skillAssignments) {
      const user = await User.findById(assignment.userId);
      if (!user) {
        console.warn(`User with ID ${assignment.userId} not found.`);
        continue;
      }

      const userSkills = [];

      for (const skillData of assignment.skills) {
        const skillDoc = await Skill.findOne({ skillName: skillData.skillName });
        if (!skillDoc) {
          console.warn(`Skill ${skillData.skillName} not found in DB.`);
          continue;
        }

        userSkills.push({
          skill: skillDoc._id,
          level: skillData.level,
          progress: skillData.progress,
          score: skillData.score,
        });
      }

      user.skills = userSkills;
      user.skillCount = userSkills.length;
      await user.save();
      console.log(`Updated skills for user ${user.username}`);
    }

    console.log("Skill seeding complete.");
    mongoose.disconnect();
  } catch (err) {
    console.error("Error during skill seeding:", err);
    mongoose.disconnect();
  }
};

seedSkillsToUsers();
