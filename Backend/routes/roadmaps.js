const express = require("express");
const router = express.Router();
const roadmapController = require("../controllers/roadmaps");

// GET roadmap for a specific role with user progress
router.get("/:role_id", roadmapController.getRoadmap);
// POST update user progress
router.post("/progress/:role_id", roadmapController.updateProgress);

module.exports = router;
