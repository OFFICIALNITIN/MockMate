// const Roadmap = require('../models/roadmaps');

// // Create a new roadmap
// exports.createRoadmap = async (req, res) => {
//   try {
//     const { title, description, milestones } = req.body;
//     // miltestones is skill level , according to the user scores.
//     // title = skill title , description = skill description

//     const roadmap = new Roadmap({
//       userId: req.user.id, // Assuming user is authenticated
//       title,
//       description,
//       milestones,
//     });

//     await roadmap.save();
//     res.status(201).json({ message: 'Roadmap created successfully', roadmap });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to create roadmap', details: err });
//   }
// };

// // Get all roadmaps for a user
// exports.getRoadmaps = async (req, res) => {
//   try {
//     const roadmaps = await Roadmap.find({ userId: req.user.id });
//     res.status(200).json(roadmaps);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch roadmaps', details: err });
//   }
// };

// // Update a roadmap
// exports.updateRoadmap = async (req, res) => {
//   try {
//     const { roadmapId } = req.params;
//     const updates = req.body;

//     const roadmap = await Roadmap.findByIdAndUpdate(
//       roadmapId,
//       { ...updates, updatedAt: Date.now() },
//       { new: true }
//     );

//     if (!roadmap) {
//       return res.status(404).json({ error: 'Roadmap not found' });
//     }

//     res.status(200).json({ message: 'Roadmap updated successfully', roadmap });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to update roadmap', details: err });
//   }
// };

// // Delete a roadmap
// exports.deleteRoadmap = async (req, res) => {
//   try {
//     const { roadmapId } = req.params;

//     const roadmap = await Roadmap.findByIdAndDelete(roadmapId);

//     if (!roadmap) {
//       return res.status(404).json({ error: 'Roadmap not found' });
//     }

//     res.status(200).json({ message: 'Roadmap deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to delete roadmap', details: err });
//   }
// };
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
