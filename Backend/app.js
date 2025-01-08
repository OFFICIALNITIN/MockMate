const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./db');


dotenv.config(); 

const app = express();

connectDB();

// Middleware
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
  res.send('MockMate Backend is Running!');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
