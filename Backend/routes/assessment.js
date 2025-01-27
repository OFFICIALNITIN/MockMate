const express = require("express");
const {
  startAssessment,
  submitAssessment,
} = require("../controllers/assessment");

const router = express.Router();

// Start AI-Based Assessment
router.post("/start", startAssessment);

// Submit Assessment
router.post("/submit", submitAssessment);

module.exports = router;
