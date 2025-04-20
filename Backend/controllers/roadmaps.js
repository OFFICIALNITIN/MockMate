const { default: mongoose } = require("mongoose");
const Roadmap = require("../models/roadmaps");
const UserProgress = require("../models/UserProgress");

// Get roadmap for a specific role
exports.getRoadmap = async (req, res) => {
  try {
    const { role_id } = req.params;
    console.log(role_id);
    const { user_id } = req.query; // Pass user_id as a query parameter
    console.log(user_id);

    const cleanUserId = user_id.trim(); // Removes spaces, newlines

    if (!mongoose.Types.ObjectId.isValid(cleanUserId)) {
      return res.status(400).json({ message: "Invalid user ID format" });
    }
    // Fetch roadmap for the role
    const roadmap = await Roadmap.find({ role_id })
      .populate("skill_id")
      .sort({ step_order: 1 });

    console.log(roadmap);
    // Fetch user progress for the skills in the roadmap
    const userProgress = await UserProgress.find({
      user_id,
      skill_id: { $in: roadmap.map((r) => r.skill_id) },
    });

    // Map progress to roadmap
    const roadmapWithProgress = roadmap.map((step) => {
      const progress = userProgress.find((p) =>
        p.skill_id.equals(step.skill_id._id)
      );
      return {
        ...step.toObject(),
        status: progress ? progress.status : "not started",
        score: progress ? progress.score : 0,
      };
    });

    res.json(roadmapWithProgress);
  } catch (error) {
    res.status(500).json({ message: "Error fetching roadmap", error });
    console.log(error);
  }
};

// Update user progress
exports.updateProgress = async (req, res) => {
  try {
    const { role_id } = req.params;
    console.log(role_id);
    const { user_id, skill_id, status } = req.body;
    const progress = await UserProgress.findOneAndUpdate(
      { user_id, role_id, skill_id },
      { status },
      { new: true, upsert: true }
    );
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: "Error updating progress", error });
  }
};
