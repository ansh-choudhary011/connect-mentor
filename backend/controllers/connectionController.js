import ConnectionRequest from "../models/ConnectionRequest.js";
import User from "../models/User.js";

/**
 * POST /api/requests/send
 * Student sends a mentorship request to a mentor
 */
export const sendRequest = async (req, res) => {
  try {
    const { mentorId } = req.body;
    const studentId = req.user._id;

    // Validation
    if (!mentorId) {
      return res.status(400).json({ message: "Mentor ID is required" });
    }

    // Check if mentor exists and has mentor role
    const mentor = await User.findById(mentorId);
    if (!mentor || mentor.role !== "mentor") {
      return res.status(404).json({ message: "Mentor not found" });
    }

    // Check if already connected (pending or accepted)
    const existingRequest = await ConnectionRequest.findOne({
      studentId,
      mentorId,
      status: { $in: ["pending", "accepted"] },
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "Request already exists or already connected",
      });
    }

    // Create new request
    const newRequest = new ConnectionRequest({
      studentId,
      mentorId,
      status: "pending",
    });

    await newRequest.save();

    res.status(201).json({
      message: "Connection request sent successfully",
      request: {
        id: newRequest._id,
        mentorId: newRequest.mentorId,
        studentId: newRequest.studentId,
        status: newRequest.status,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET /api/requests/mentor
 * Mentor views incoming requests
 */
export const getMentorRequests = async (req, res) => {
  try {
    const mentorId = req.user._id;

    const requests = await ConnectionRequest.find({
      mentorId,
      status: "pending",
    })
      .populate("studentId", "firstName lastName email domain")
      .lean();

    // Format for frontend
    const formatted = requests.map((r) => ({
      id: r._id,
      studentId: r.studentId?._id,
      studentName: `${r.studentId?.firstName || ""} ${r.studentId?.lastName || ""}`.trim(),
      studentEmail: r.studentId?.email || "",
      domain: r.studentId?.domain || "",
      subject: "Mentorship Request",
      status: r.status,
      createdAt: r.createdAt,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * PUT /api/requests/:id/accept
 * Mentor accepts a request
 */
export const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const mentorId = req.user._id;

    // Find request
    const request = await ConnectionRequest.findById(id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // Verify this request belongs to the mentor
    if (request.mentorId.toString() !== mentorId.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to accept this request" });
    }

    // Update status
    request.status = "accepted";
    await request.save();

    res.json({
      message: "Request accepted successfully",
      request: {
        id: request._id,
        status: request.status,
        studentId: request.studentId,
        mentorId: request.mentorId,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * PUT /api/requests/:id/reject
 * Mentor rejects a request
 */
export const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const mentorId = req.user._id;

    // Find request
    const request = await ConnectionRequest.findById(id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // Verify this request belongs to the mentor
    if (request.mentorId.toString() !== mentorId.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to reject this request" });
    }

    // Update status
    request.status = "rejected";
    await request.save();

    res.json({
      message: "Request rejected successfully",
      request: {
        id: request._id,
        status: request.status,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET /api/connections/student
 * Student views all accepted mentors (for chat and sessions)
 */
export const getAcceptedConnections = async (req, res) => {
  try {
    const studentId = req.user._id;

    // Find all accepted requests for this student
    const connections = await ConnectionRequest.find({
      studentId,
      status: "accepted",
    })
      .populate("mentorId", "firstName lastName email domain expertise")
      .lean();

    // Format for frontend
    const formatted = connections.map((c) => ({
      id: c.mentorId?._id,
      _id: c.mentorId?._id,
      name: `${c.mentorId?.firstName || ""} ${c.mentorId?.lastName || ""}`.trim(),
      firstName: c.mentorId?.firstName || "",
      lastName: c.mentorId?.lastName || "",
      email: c.mentorId?.email || "",
      domain: c.mentorId?.domain || "General",
      expertise: c.mentorId?.expertise || [],
      connectionId: c._id,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET /api/requests/student
 * Student sees all sent requests + status
 */
export const getStudentRequests = async (req, res) => {
  try {
    const studentId = req.user._id;

    const requests = await ConnectionRequest.find({ studentId })
      .populate("mentorId", "firstName lastName email domain expertise")
      .lean();

    const formatted = requests.map((r) => ({
      id: r._id,
      status: r.status, // pending / accepted / rejected
      mentorId: r.mentorId?._id,
      mentorName: `${r.mentorId?.firstName || ""} ${r.mentorId?.lastName || ""}`.trim(),
      mentorEmail: r.mentorId?.email || "",
      domain: r.mentorId?.domain || "",
      expertise: r.mentorId?.expertise || [],
      createdAt: r.createdAt,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/**
 * GET /api/connections/mentor
 * Mentor views all accepted students (for chat & sessions)
 */
export const getMentorConnections = async (req, res) => {
  try {
    const mentorId = req.user._id;

    const connections = await ConnectionRequest.find({
      mentorId,
      status: "accepted",
    })
      .populate("studentId", "firstName lastName email domain")
      .lean();

    const formatted = connections.map((c) => ({
      id: c.studentId?._id,
      _id: c.studentId?._id,
      name: `${c.studentId?.firstName || ""} ${c.studentId?.lastName || ""}`.trim(),
      email: c.studentId?.email || "",
      domain: c.studentId?.domain || "General",
      connectionId: c._id,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};