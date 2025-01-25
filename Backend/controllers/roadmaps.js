const Roadmap = require('../models/roadmaps');

// Create a new roadmap
exports.createRoadmap = async (req, res) => {
  try {
    const { title, description, milestones } = req.body; 
    // miltestones is skill level , according to the user scores.
    // title = skill title , description = skill description

    const roadmap = new Roadmap({
      userId: req.user.id, // Assuming user is authenticated
      title,
      description,
      milestones,
    });

    await roadmap.save();
    res.status(201).json({ message: 'Roadmap created successfully', roadmap });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create roadmap', details: err });
  }
};

// Get all roadmaps for a user
exports.getRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ userId: req.user.id });
    res.status(200).json(roadmaps);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch roadmaps', details: err });
  }
};

// Update a roadmap
exports.updateRoadmap = async (req, res) => {
  try {
    const { roadmapId } = req.params;
    const updates = req.body;

    const roadmap = await Roadmap.findByIdAndUpdate(
      roadmapId,
      { ...updates, updatedAt: Date.now() },
      { new: true }
    );

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    res.status(200).json({ message: 'Roadmap updated successfully', roadmap });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update roadmap', details: err });
  }
};

// Delete a roadmap
exports.deleteRoadmap = async (req, res) => {
  try {
    const { roadmapId } = req.params;

    const roadmap = await Roadmap.findByIdAndDelete(roadmapId);

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    res.status(200).json({ message: 'Roadmap deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete roadmap', details: err });
  }
};
