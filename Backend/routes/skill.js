const express = require("express");
// const { generateSkill } = require("../services/aiService");
const router = express.Router();

router.post("/generate", async (req, res) => {
  //   try {
  //     const { basePrompt } = req.body; // e.g., "Generate a skill related to software engineering"
  //     const skill = await generateSkill(basePrompt);
  //     res.status(200).json({ skill });
  //   } catch (error) {
  //     res
  //       .status(500)
  //       .json({ message: "Error generating skill", error: error.message });
  //   }
});

module.exports = router;
