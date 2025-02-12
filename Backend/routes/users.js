const express = require("express");
const { updateUserInfo } = require("../controllers/users");

const router = express.Router();

router.patch("/updateUser", updateUserInfo);

module.exports = router;
