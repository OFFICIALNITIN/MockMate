const express = require('express');
const { getQuestionsBySkillId } = require('../controllers/skill'); // Import controller method
const router = express.Router();

// GET /api/skills/:skillId/questions - Fetch questions for a skill
router.get('/:skillId/questions', getQuestionsBySkillId);

module.exports = router;
