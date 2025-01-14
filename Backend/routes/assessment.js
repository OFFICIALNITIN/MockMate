router.post('/generate-assessment', async (req, res) => {
  try {
    const { skillName } = req.body;
    const prompt = `Generate 3 MCQ questions for the skill: ${skillName}. Format each question as { "questionText": "Your question?", "options": ["Option1", "Option2", "Option3"], "answer": "Correct option" }`;
    const assessment = await generateSkill(prompt);
    res.status(200).json({ assessment: JSON.parse(assessment) });
  } catch (error) {
    res.status(500).json({ message: 'Error generating assessment', error: error.message });
  }
});
