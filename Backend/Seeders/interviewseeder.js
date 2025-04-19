const mongoose = require('mongoose');
const User = require('../models/User');
const Skill = require('../models/Skills');
const Role = require('../models/role');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      "mongodb+srv://mockmate:mockmate_admin147@mockmate.b1apy.mongodb.net/?retryWrites=true&w=majority&appName=mockmate"
    );

    console.log("Connected to MongoDB");

    // Clear existing user and skill data only

    // Get existing roles from database
    const existingRoles = await Role.find({});
    if (existingRoles.length === 0) {
      throw new Error("No roles found in database - please ensure roles are seeded first");
    }

    // Find specific roles by their names
    const softwareEngineerRole = existingRoles.find(r => r.roleName === "Software Engineer");
    const dataScientistRole = existingRoles.find(r => r.roleName === "Data Scientist");
    const devOpsEngineerRole = existingRoles.find(r => r.roleName === "DevOps Engineer");

    if (!softwareEngineerRole || !frontendDeveloperRole || !dataScientistRole || !devOpsEngineerRole) {
      throw new Error("Required roles not found in database");
    }

    // Create Users with references to existing roles
    const users = await User.insertMany([
      // User 1 - JavaScript expert (score 90)
      {
        username: 'js_expert',
        password: '$2a$10$hashedpassword',
        email: 'js.expert@example.com',
        name: 'John Smith',
        gender: 'Male',
        college: 'Tech University',
        year: '4th',
        branch: 'CSE',
        profileImage: 'https://example.com/profiles/js_expert.jpg',
        isProfileSetup: true,
        role: softwareEngineerRole._id,
        skills: [
          {
            skill: skills[0]._id, // JavaScript
            level: 'Advanced',
            score: 90,
            progress: 95
          }
        ]
      },
      // User 2 - JavaScript intermediate (score 75)
      {
        username: 'web_dev',
        password: '$2a$10$hashedpassword',
        email: 'web.dev@example.com',
        name: 'Sarah Johnson',
        gender: 'Female',
        college: 'State College',
        year: '3rd',
        branch: 'IT',
        profileImage: 'https://example.com/profiles/web_dev.jpg',
        isProfileSetup: true,
        role: frontendDeveloperRole._id,
        skills: [
          {
            skill: skills[0]._id, // JavaScript
            level: 'Intermediate',
            score: 75,
            progress: 80
          }
        ],
        createdAt: new Date('2024-01-15') // Older account
      },
      // User 3 - JavaScript beginner (score 60)
      {
        username: 'coding_newbie',
        password: '$2a$10$hashedpassword',
        email: 'newbie@example.com',
        name: 'Alex Chen',
        gender: 'Male',
        college: 'Community College',
        year: '2nd',
        branch: 'CSE',
        profileImage: 'https://example.com/profiles/newbie.jpg',
        isProfileSetup: true,
        role: softwareEngineerRole._id,
        skills: [
          {
            skill: skills[0]._id, // JavaScript
            level: 'Beginner',
            score: 60,
            progress: 65
          }
        ]
      },
      // User 4 - JavaScript advanced (score 85)
      {
        username: 'senior_dev',
        password: '$2a$10$hashedpassword',
        email: 'senior@example.com',
        name: 'Robert Brown',
        gender: 'Male',
        college: 'Ivy University',
        year: 'Graduate',
        branch: 'CS',
        profileImage: 'https://example.com/profiles/senior.jpg',
        isProfileSetup: true,
        role: backendDeveloperRole._id,
        skills: [
          {
            skill: skills[0]._id, // JavaScript
            level: 'Advanced',
            score: 85,
            progress: 90
          }
        ],
        createdAt: new Date('2023-11-20') // Oldest account
      },
      // User 5 - JavaScript intermediate (score 75) - same score as User 2 but newer
      {
        username: 'mid_level',
        password: '$2a$10$hashedpassword',
        email: 'midlevel@example.com',
        name: 'Emily Wilson',
        gender: 'Female',
        college: 'City College',
        year: '3rd',
        branch: 'CSE',
        profileImage: 'https://example.com/profiles/midlevel.jpg',
        isProfileSetup: true,
        role: frontendDeveloperRole._id,
        skills: [
          {
            skill: skills[0]._id, // JavaScript
            level: 'Intermediate',
            score: 75,
            progress: 78
          }
        ],
        createdAt: new Date('2024-03-01') // Newer account
      },
      // User 6 - Different skill (Python)
      {
        username: 'python_dev',
        password: '$2a$10$hashedpassword',
        email: 'python@example.com',
        name: 'Michael Davis',
        gender: 'Male',
        college: 'Tech Institute',
        year: '4th',
        branch: 'CSE',
        profileImage: 'https://example.com/profiles/python.jpg',
        isProfileSetup: true,
        role: dataScientistRole._id,
        skills: [
          {
            skill: skills[1]._id, // Python
            level: 'Advanced',
            score: 95,
            progress: 98
          }
        ]
      }
    ]);

    console.log('Database seeded successfully!');
    console.log(`Created ${skills.length} skills`);
    console.log(`Created ${users.length} users`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();