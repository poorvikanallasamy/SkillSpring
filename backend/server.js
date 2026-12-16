
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("./models/User");
const Skill = require("./models/Skill");

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET =
  process.env.JWT_SECRET || "skillspring_dev_secret_change_me";

// Test backend
app.get("/", (req, res) => {
  res.send("Welcome to SkillSpring Backend!");
});

// Create and verify login token
function createToken(user) {
  return jwt.sign(
    { userId: user._id },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Please login first.",
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login. Please login again.",
    });
  }
}

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all fields.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters.",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "This email is already registered. Please login.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
    });

    const token = createToken(user);

    res.status(201).json({
      message: "Registration successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      message: "Registration failed. Please try again.",
    });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter your email and password.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = createToken(user);

    res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Login failed. Please try again.",
    });
  }
});

// SAVE OR UPDATE A SKILL
app.post("/api/skills", authenticateToken, async (req, res) => {
  try {
    const { career, skillName, isLearned } = req.body;

    if (
      typeof career !== "string" ||
      !career.trim() ||
      typeof skillName !== "string" ||
      !skillName.trim() ||
      typeof isLearned !== "boolean"
    ) {
      return res.status(400).json({
        message: "Please provide valid skill details.",
      });
    }

    let savedSkill = await Skill.findOne({
      userId: req.userId,
      career: career.trim(),
      skillName: skillName.trim(),
    });

    if (savedSkill) {
      savedSkill.isLearned = isLearned;
      await savedSkill.save();
    } else {
      savedSkill = await Skill.create({
        userId: req.userId,
        career: career.trim(),
        skillName: skillName.trim(),
        isLearned,
      });
    }

    res.status(200).json({
      message: "Skill saved successfully!",
      skill: savedSkill,
    });
  } catch (error) {
    console.error("Save skill error:", error);

    res.status(500).json({
      message: "Could not save skill.",
    });
  }
});

// GET ONLY THE LOGGED-IN USER'S SKILLS
app.get("/api/skills", authenticateToken, async (req, res) => {
  try {
    const skills = await Skill.find({
      userId: req.userId,
    });

    res.status(200).json(skills);
  } catch (error) {
    console.error("Get skills error:", error);

    res.status(500).json({
      message: "Could not retrieve skills.",
    });
  }
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`SkillSpring server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:");
    console.error(error);
  });
