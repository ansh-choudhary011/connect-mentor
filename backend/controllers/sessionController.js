import Session from "../models/Session.js";
import ConnectionRequest from "../models/ConnectionRequest.js";

/*
========================================
GET STUDENT SESSIONS
GET /api/sessions/student
========================================
*/
export const getStudentSessions = async (req, res) => {
  try {
    const studentId = req.user._id;

    // Find accepted mentor connections
    const acceptedConnections = await ConnectionRequest.find({
      studentId,
      status: "accepted",
    })
      .select("mentorId")
      .lean();

    const acceptedMentorIds = acceptedConnections.map(
      (connection) => connection.mentorId
    );

    // Fetch sessions only with accepted mentors
    const sessions = await Session.find({
      studentId,
      mentorId: { $in: acceptedMentorIds },
    })
      .populate("mentorId", "firstName lastName email domain")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(sessions);
  } catch (error) {
    console.error("Get Student Sessions Error:", error.message);
    res.status(500).json({ message: "Server error while fetching sessions" });
  }
};

/*
========================================
GET MENTOR SESSIONS
GET /api/sessions/mentor
========================================
*/
export const getMentorSessions = async (req, res) => {
  try {
    const mentorId = req.user._id;

    // Find accepted student connections
    const acceptedConnections = await ConnectionRequest.find({
      mentorId,
      status: "accepted",
    })
      .select("studentId")
      .lean();

    const acceptedStudentIds = acceptedConnections.map(
      (connection) => connection.studentId
    );

    // Fetch sessions only with accepted students
    const sessions = await Session.find({
      mentorId,
      studentId: { $in: acceptedStudentIds },
    })
      .populate("studentId", "firstName lastName email")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(sessions);
  } catch (error) {
    console.error("Get Mentor Sessions Error:", error.message);
    res.status(500).json({ message: "Server error while fetching sessions" });
  }
};