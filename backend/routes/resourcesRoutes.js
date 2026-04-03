import express from "express";
import { getResources, addResource } from "../controllers/resourcesController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getResources);
router.post("/", protect, addResource);

export default router;
