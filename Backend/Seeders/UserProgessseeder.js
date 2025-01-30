const mongoose = require('mongoose');
const UserProgress = require('../models/UserProgress');

const userProgressData = [
    {
        user_id: '6797ad4e1fb253ddb5a85605', // User ID for "nitinJ"
        skill_id: '678a5e44d7b8b70516c661f5', // Data Structures skill ID
        status: 'completed',
        score: 85,
    },
    {
        user_id: '6797ad4e1fb253ddb5a85605', // User ID for "nitinJ"
        skill_id: '678a5e44d7b8b70516c661ee', // Node.js skill ID
        status: 'in progress',
        score: 60,
    },
    {
        user_id: '6797ad4e1fb253ddb5a85605', // User ID for "nitinJ"
        skill_id: '678a5e44d7b8b70516c661f2', // MongoDB skill ID
        status: 'not started',
        score: 0,
    },
    {
        user_id: '6797ad4e1fb253ddb5a85605', // User ID for "nitinJ"
        skill_id: '678a5e44d7b8b70516c661f5', // Data Structures skill ID
        status: 'in progress',
        score: 70,
    },
    
];


const seedUserProgress = async () => {
  try {
    await mongoose.connect('mongodb+srv://mockmate:mockmate_admin147@mockmate.b1apy.mongodb.net/?retryWrites=true&w=majority&appName=mockmate', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    await UserProgress.deleteMany({});
    await UserProgress.insertMany(userProgressData);
    console.log('User progress data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding user progress data:', error);
    process.exit(1);
  }
};

seedUserProgress();