const express = require("express");
const {
  createMeeting,
  getToken,
  validateMeeting,
} = require("../controllers/meeting");

const router = express.Router();

router.post("/getToken", getToken);
// router.post("/create-meeting", createMeeting);
// router.get("/validate-meeting/:meetingId", validateMeeting);

module.exports = router;
