// 1️⃣ IMPORTS (TOP)
const express = require("express");
const router = express.Router();
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("./middleware/auth");
const admin = require("./middleware/admin");

// 2️⃣ TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Auth route working");
});

// 3️⃣ REGISTER ROUTE
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user"
    });

    res.status(201).json({
      message: "User registered successfully",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4️⃣ LOGIN ROUTE
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔒 USER PROTECTED ROUTE (BASIC)
router.get("/profile", auth, (req, res) => {
  res.json({
    message: "Welcome to your profile",
    userId: req.user.id,
    role: req.user.role
  });
});

// ✅ NEW: FULL USER PROFILE ROUTE
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// 👑 ADMIN PROTECTED ROUTE
router.get("/admin", auth, admin, (req, res) => {
  res.json({
    message: "Welcome Admin 👑",
    adminId: req.user.id
  });
});

// 5️⃣ EXPORT
module.exports = router;
