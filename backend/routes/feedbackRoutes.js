import express from "express";
import { getFeedback, addFeedback } from "../controllers/feedbackController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getFeedback);
router.post("/", protect, addFeedback);

export default router;
