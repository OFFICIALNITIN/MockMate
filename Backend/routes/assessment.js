const express = require('express');
const router = express.Router();
const Assessment = require('../models/Assessment');

// Create a new assessment
router.post('/', async (req, res) => {
  try {
    const { userId, skillId, questions } = req.body;

    const newAssessment = new Assessment({
      userId,
      skillId,
      questions,
    });

    await newAssessment.save();

    res.status(201).json({ message: 'Assessment created successfully', assessment: newAssessment });
  } catch (err) {
    res.status(500).json({ message: 'Error creating assessment', error: err.message });
  }
});

// Fetch all assessments for a user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const assessments = await Assessment.find({ userId }).populate('skillId', 'skillName');

    res.status(200).json(assessments);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching assessments', error: err.message });
  }
});

module.exports = router;
