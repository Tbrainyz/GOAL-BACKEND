const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

// Register a new user
exports.registerUser = async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    // Validate input
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    // Check if username or email already exists
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // Create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    // Return user data and token
    res
      .status(201)
      .json({ _id: user._id, 
        username: user.username,
         email: user.email,
            token: generateToken(user._id),
         });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.loginUser = async (req, res) => {
  try {
    const { identfier, password } = req.body;
    // Validate input
    if (!identfier || !password) {
      return res.status(404).json({ message: "All fields are required" });
    }
    // Find user by username or email
    const user = await User.findOne({ $or: [{ username: identfier }, { email: identfier }] }).select("+password");
    if (!user) {
      return res.status(404).json({ message: "Invalid credentials" });
    }
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    // respond with user data and token
    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};