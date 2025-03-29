const express = require("express");
const router = express.Router();
const {
  generateQuestions,
  evaluateAnswer,
  findPeer
} = require("../controllers/interview");
//const auth = require("../middleware/auth");

// Generate interview questions
router.post("/generate-questions",  generateQuestions);

// Evaluate user's answer
router.post("/evaluate-answer",  evaluateAnswer);

// Match peer for interview practice
router.post("/find-peer", findPeer);
module.exports = router;