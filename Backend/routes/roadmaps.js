const express = require('express');
const router = express.Router();
const roadmapController = require('../controllers/roadmaps');
const { authenticateUser } = require('../controllers/auth');

// Routes
router.post('/', authenticateUser, roadmapController.createRoadmap);
router.get('/', authenticateUser, roadmapController.getRoadmaps);
router.put('/:roadmapId', authenticateUser, roadmapController.updateRoadmap);
router.delete('/:roadmapId', authenticateUser, roadmapController.deleteRoadmap);

module.exports = router;
