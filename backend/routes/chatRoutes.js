import express from "express";
import { sendMessage, getMessages } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Send message
router.post("/send", protect, sendMessage);

// Get chat messages with a user
router.get("/messages/:userId", protect, getMessages);

export default router;