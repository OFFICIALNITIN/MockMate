const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const skillRoutes = require('./routes/skill'); 
const assessmentRoutes = require('./routes/assessment');

dotenv.config();

const app = express();

// Middleware
app.use(express.json()); 

// Routes
app.use('/api/auth', middleqare ,authRoutes); // Authentication Routes
app.use('/api/skills', skillRoutes); // Skill Routes (newly added)
app.use('/api/assessments', assessmentRoutes); 

// Test Route
app.get('/', (req, res) => {
  res.send('MockMate Backend is Running!');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected...'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
