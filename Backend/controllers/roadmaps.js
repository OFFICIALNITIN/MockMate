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
    const { user_id, skill_id, status, roadmap_id, topic_index } = req.body;
    console.log(req.body)

    // 1. Update or create user progress (existing behavior)
    const progress = await UserProgress.findOneAndUpdate(
      { user_id, role_id, skill_id },
      { status },
      { new: true, upsert: true }
    );

    // 2. Update topic completion in the roadmap
    const roadmap = await Roadmap.findById(roadmap_id);
    if (!roadmap) {
      return res.status(404).json({ message: "Roadmap not found" });
    }

    const index = parseInt(topic_index);
    if (index < 0 || index >= roadmap.topics.length) {
      return res.status(400).json({ message: "Invalid topic index" });
    }

    roadmap.topics[index].isCompleted = status;

    // 3. Recalculate progress based on completed topics
    const completedCount = roadmap.topics.filter(t => t.isCompleted).length;
    roadmap.progress = Math.round((completedCount / roadmap.topics.length) * 100);

    roadmap.updatedAt = Date.now();
    await roadmap.save();

    res.status(200).json({
      message: "Progress updated successfully",
      userProgress: progress,
      roadmapProgress: roadmap.progress,
      roadmap
    });

  } catch (error) {
    console.error("Error updating progress:", error);
    res.status(500).json({ message: "Error updating progress", error });
  }
};
