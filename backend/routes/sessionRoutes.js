import express from "express";
import {
  getStudentSessions,
  getMentorSessions,
} from "../controllers/sessionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student sessions
router.get("/student", protect, getStudentSessions);

// Mentor sessions
router.get("/mentor", protect, getMentorSessions);

export default router;