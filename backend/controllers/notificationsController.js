import Notification from "../models/Notification.js";

// GET /api/notifications
export const getNotifications = async (req, res) => {
  try {
    const notes = await Notification.find({ studentId: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/notifications (create)
export const addNotification = async (req, res) => {
  try {
    const { type, title, description, time } = req.body;
    const note = await Notification.create({
      studentId: req.user._id,
      type,
      title,
      description,
      time: time || "Just now",
    });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
