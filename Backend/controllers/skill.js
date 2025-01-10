const Skill = require('../models/Skills');

// Fetch questions for a skill
exports.getQuestionsBySkillId = async (req, res) => {
  const { skillId } = req.params;

  try {
    const skill = await Skill.findById(skillId);

    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    res.status(200).json(skill.questions);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
};
