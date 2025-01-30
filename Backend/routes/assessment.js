const express = require("express");
const {
  startAssessment,
  submitAssessment,
  checkStatus,
} = require("../controllers/assessment");

const router = express.Router();

// Start AI-Based Assessment
router.post("/start", startAssessment);

// Submit Assessment
router.post("/submit", submitAssessment);

//check assessment status
router.get("/status", checkStatus);

module.exports = router;
