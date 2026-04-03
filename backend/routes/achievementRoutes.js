import express from "express";
import { getAchievements, updateAchievements } from "../controllers/achievementController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAchievements);
router.post("/", protect, updateAchievements);

export default router;
