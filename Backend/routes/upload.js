const express = require("express");
const upload = require("../middlewares/multer");
const User = require("../models/User");
const cloudinary = require("../utils/cloudinary.js");
const streamifier = require("streamifier");

const router = express.Router();

router.post("/:userId", upload.single("image"), async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log(userId);
    console.log(req.file);

    const userExist = await User.findById(userId);

    if (!userExist) {
      return res.status(404).json({ error: "User not found" });
    }

    if (!req.file) return res.status(400).json({ error: "No image provided" });

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "profile_images" },
      async (error, result) => {
        if (error) return res.status(500).json({ error: "Upload failed" });

        const updatedUser = await User.findByIdAndUpdate(
          userId,
          { profileImage: result.secure_url },
          { new: true }
        );

        res.status(200).json({
          message: "Image uploaded successfully!",
          profileImage: result.secure_url,
        });
      }
    );

    console.log(uploadStream);
    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
