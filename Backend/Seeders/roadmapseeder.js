const mongoose = require('mongoose');
const Roadmap = require('../models/roadmaps');
const roadmapData = [
    
      {
          "skill_id": "678a5e44d7b8b70516c661f5",
          "step_name": "Learn Data Structures Basics",
          "step_description": "Understand arrays, linked lists, stacks, and queues.",
          "step_order": 1
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f5",
          "step_name": "Practice Trees and Graphs",
          "step_description": "Implement tree traversals, shortest path algorithms, and DFS/BFS.",
          "step_order": 2
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f5",
          "step_name": "Master Sorting and Searching",
          "step_description": "Learn Quick Sort, Merge Sort, Binary Search, and Hashing techniques.",
          "step_order": 3
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f5",
          "step_name": "Understand Dynamic Programming",
          "step_description": "Solve problems using memoization and tabulation techniques.",
          "step_order": 4
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f5",
          "step_name": "Build a Project",
          "step_description": "Implement an efficient algorithm-based project like a scheduling system.",
          "step_order": 5
        },
        {
          "skill_id": "678a5e44d7b8b70516c661ee",
          "step_name": "Learn Node.js Basics",
          "step_description": "Understand the Node.js runtime and its event-driven architecture.",
          "step_order": 1
        },
        {
          "skill_id": "678a5e44d7b8b70516c661ee",
          "step_name": "Build a Simple API",
          "step_description": "Create a REST API using Express.js.",
          "step_order": 2
        },
        {
          "skill_id": "678a5e44d7b8b70516c661ee",
          "step_name": "Learn File System Module",
          "step_description": "Practice reading and writing files using the fs module.",
          "step_order": 3
        },
        {
          "skill_id": "678a5e44d7b8b70516c661ee",
          "step_name": "Understand Middleware",
          "step_description": "Learn how to create and use middleware in Express.js.",
          "step_order": 4
        },
        {
          "skill_id": "678a5e44d7b8b70516c661ee",
          "step_name": "Build a CRUD Application",
          "step_description": "Create a blog application with CRUD functionality.",
          "step_order": 5
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f2",
          "step_name": "Learn MongoDB Basics",
          "step_description": "Understand NoSQL concepts and MongoDB document structure.",
          "step_order": 1
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f2",
          "step_name": "Practice CRUD Operations",
          "step_description": "Perform Create, Read, Update, and Delete operations in MongoDB.",
          "step_order": 2
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f2",
          "step_name": "Learn Mongoose",
          "step_description": "Use Mongoose to interact with MongoDB in a Node.js application.",
          "step_order": 3
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f2",
          "step_name": "Understand Indexing",
          "step_description": "Learn how to create indexes for faster queries.",
          "step_order": 4
        },
        {
          "skill_id": "678a5e44d7b8b70516c661f2",
          "step_name": "Build a Database for a Project",
          "step_description": "Design and implement a database for a blog or e-commerce app.",
          "step_order": 5
        }
    
      
  ];



const seedRoadmap = async () => {
  try {
    await mongoose.connect('mongodb+srv://mockmate:mockmate_admin147@mockmate.b1apy.mongodb.net/?retryWrites=true&w=majority&appName=mockmate', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    await Roadmap.deleteMany({});
    await Roadmap.insertMany(roadmapData);
    console.log('Roadmap data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding roadmap data:', error);
    process.exit(1);
  }
};

seedRoadmap();