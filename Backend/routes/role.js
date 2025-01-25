const express = require("express");
const {
  getRoles,
  selectRole,
} = require("../controllers/role"); // Import controller functions

const router = express.Router();

// Route to get all roles
router.get("/", getRoles);

// Route to select a role
router.post("/select-role", selectRole);

module.exports = router;
