import Message from "../models/Message.js";
import Connection from "../models/ConnectionRequest.js";

// Send message
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;
    const senderId = req.user._id;
    const senderRole = req.user.role;

    // 🔒 SECURITY: Only allow chat if connection accepted
    const connection = await Connection.findOne({
      studentId: senderRole === "student" ? senderId : receiverId,
      mentorId: senderRole === "mentor" ? senderId : receiverId,
      status: "accepted",
    });

    if (!connection) {
      return res.status(403).json({
        message: "Chat not allowed. Connection not accepted.",
      });
    }

    const message = await Message.create({
      senderId,
      receiverId,
      senderRole,
      text,
    });

    res.status(201).json(message);
  } catch (error) {
    console.error("Send Message Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get messages between mentor & student
export const getMessages = async (req, res) => {
  try {
    const otherUserId = req.params.userId;
    const currentUserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: currentUserId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: currentUserId },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    console.error("Fetch Messages Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};