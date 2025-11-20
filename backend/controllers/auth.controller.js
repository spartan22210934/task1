import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import  protect  from "../middleware/auth.middleware.js";
const router = express.Router();



// Helper: generate JWT with role included
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role }, // include role in payload
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};
// Register

router.post("/register", async (req, res) => {
  try {
    const { name, email, password ,role} = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password, role: role || "user", });
    res.status(201).json({ id: user._id, email: user.email,role: user.role, });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
      res.json({ token,
        role: user.role,
       });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/logout", protect, async (req, res) => {
  try {
    // Clear JWT cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: true, // set true in production with HTTPS
      sameSite: "strict",
    });

    // Example: remove refresh token from DB if you store them
    // await Token.deleteOne({ userId: req.user.id });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Logout failed", error: error.message });
  }
});



export default router;