import express from "express";
import {
  sendRequest,
  getMentorRequests,
  acceptRequest,
  rejectRequest,
  getAcceptedConnections,
  getStudentRequests,
  getMentorConnections,
} from "../controllers/connectionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/send", protect, sendRequest);
router.get("/mentor", protect, getMentorRequests);
router.get("/student", protect, getStudentRequests);
router.put("/:id/accept", protect, acceptRequest);
router.put("/:id/reject", protect, rejectRequest);
router.get("/connections/student", protect, getAcceptedConnections);
router.get("/connections/mentor", protect, getMentorConnections);

export default router;