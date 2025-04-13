const express = require("express");
const router = express.Router();
const {
  generateQuestions,
  evaluateFullInterviewController,
  findPeer
} = require("../controllers/interview");
//const auth = require("../middleware/auth");

// Generate interview questions
router.post("/generate-questions",  generateQuestions);

// Evaluate user's answer
router.post("/evaluate-answer",  evaluateFullInterviewController);

// Match peer for interview practice
router.post("/find-peer", findPeer);
module.exports = router;