const User = require("../models/User");

export const checkProfileSetup = async (req, res, next) => {
  const userId = req.user.id;

  const user = await User.findById(userId);

  if (!user || !user.isProfileSetup) {
    return res.status(403).json({ error: "Complete your profile first" });
  }

  next();
};
