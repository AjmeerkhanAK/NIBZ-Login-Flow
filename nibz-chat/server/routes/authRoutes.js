
import express from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  getMe
} from "../controllers/authController.js";

import { protect } from "../middlewarre/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/me", protect, getMe);

// Logout
router.post("/logout", logoutUser);

export default router;
