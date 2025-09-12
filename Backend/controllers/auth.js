const sendOtp = require("../utils/sendOtp");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

let otpStore = {}; // Temporary storage for OTPs

// 1. User Signup & Send OTP
const signupUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!email || !username || !password) {
    return res.status(400).json({ error: "All fields are required!" });
  }

  try {
    // Check if the email is already in use
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered!" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[email] = { otp, expiresAt: Date.now() + 600000 }; // Store OTP with expiry time (1 minute)

    // Send OTP to the user
    await sendOtp(email, otp);

    res.status(200).json({ message: "OTP sent to your email. Please verify." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Verify OTP & Register User
const verifyOtpAndRegister = async (req, res) => {
  const { email, otp, username, name, password } = req.body;

  try {
    // Check if the OTP is valid and not expired
    const otpData = otpStore[email];
    if (!otpData) {
      return res.status(400).json({ error: "OTP not sent or expired!" });
    }

    if (otp !== otpData.otp.toString()) {
      return res.status(400).json({ error: "Invalid OTP!" });
    }

    // Check if OTP expired
    if (Date.now() > otpData.expiresAt) {
      delete otpStore[email];
      return res
        .status(400)
        .json({ error: "OTP expired. Please request a new one." });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new User({
      username,
      email,
      name,
      password: hashedPassword,
    });
    await newUser.save();

    // Clear OTP from store
    delete otpStore[email];

    res.status(201).json({ message: "User registered successfully!", newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. User Sign In (with username and password)
const signinUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username }).populate("role", "roleName");
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials!" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials!" });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Sign in successful!", user, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateUser = async (req, res) => {
  const { userId, gender, college, year, branch, fullName } = req.body;
  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        gender,
        college,
        year,
        branch,
        isProfileSetup: true,
      },

      { new: true }
    );

    res.status(200).json({ message: "User updated", updatedUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { signupUser, verifyOtpAndRegister, signinUser, updateUser };
