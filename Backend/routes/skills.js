const express = require("express");
const { getSkills, removeSkill } = require("../controllers/skills");

const router = express.Router();

router.get("/:userId", getSkills);
router.delete("/:userId", removeSkill);

module.exports = router;
