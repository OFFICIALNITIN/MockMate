const express = require("express");
const {
  signupUser,
  verifyOtpAndRegister,
  signinUser,
  updateUser,
} = require("../controllers/auth");

const router = express.Router();

// Route for Sign Up (Send OTP)
router.post("/signup", signupUser);

// Route for Verify OTP and Register
router.post("/verify-otp", verifyOtpAndRegister);

// Route for Sign In (with username and password)
router.post("/signin", signinUser);

router.post("/update", updateUser);

// Route for add skill to uder
//router.post('/add-skill', addSkill);

//Route for get skill assessment
//router.get('/assessment', getSkillAssessment);

//Router for update-skill

//router.get('/update-skill', updateSkill);

module.exports = router;
