require('dotenv').config(); 
const mongoose = require('mongoose');
const Skill = require('./models/Skills'); 


// Sample dataset
const skillsData = [
  {
    skillName: 'JavaScript',
    questions: [
      {
        level: 'Easy',
        questionText: "What does 'var' keyword do in JavaScript?",
        options: [
          'Declares a variable',
          'Defines a function',
          'Imports a library',
          'Starts a loop',
        ],
        correctOption: 0,
      },
      {
        level: 'Medium',
        questionText: 'Which method converts JSON to a JavaScript object?',
        options: [
          'JSON.parse()',
          'JSON.stringify()',
          'JSON.toObject()',
          'JSON.convert()',
        ],
        correctOption: 0,
      },
      {
        level: 'Hard',
        questionText: "What is the output of 'console.log(0.1 + 0.2 === 0.3)'?",
        options: ['true', 'false', 'undefined', 'Error'],
        correctOption: 1,
      },
    ],
  },
];

const seedSkills = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
      .then(() => console.log('MongoDB connected...'))
      .catch((err) => console.log('MongoDB connection error:', err));


    // Insert skills
    await Skill.deleteMany(); // Clear existing data
    await Skill.insertMany(skillsData);

    console.log('Skills seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedSkills();
