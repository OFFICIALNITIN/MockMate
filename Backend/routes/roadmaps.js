const express = require("express");
const router = express.Router();
const roadmapController = require("../controllers/roadmaps");
// const { authenticateUser } = require('../controllers/auth');

// // Routes
// router.post('/', authenticateUser, roadmapController.createRoadmap);
// router.get('/', authenticateUser, roadmapController.getRoadmaps);
// router.put('/:roadmapId', authenticateUser, roadmapController.updateRoadmap);
// router.delete('/:roadmapId', authenticateUser, roadmapController.deleteRoadmap);

// GET roadmap for a specific role with user progress
router.get("/:role_id", roadmapController.getRoadmap);
// POST update user progress
router.post("/progress/:role_id", roadmapController.updateProgress);

module.exports = router;
