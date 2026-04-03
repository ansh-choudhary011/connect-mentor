import express from "express";
import { getNotifications, addNotification } from "../controllers/notificationsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getNotifications);
router.post("/", protect, addNotification);

export default router;
