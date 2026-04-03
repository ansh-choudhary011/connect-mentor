import Feedback from "../models/Feedback.js";

// GET /api/feedback
export const getFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ studentId: req.user._id }).lean();
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/feedback (create sample)
export const addFeedback = async (req, res) => {
  try {
    const { mentor, feedback, rating } = req.body;
    const item = await Feedback.create({ studentId: req.user._id, mentor, feedback, rating, date: new Date().toISOString().split("T")[0] });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
