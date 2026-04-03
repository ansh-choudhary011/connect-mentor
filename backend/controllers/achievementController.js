import Achievement from "../models/Achievement.js";

// GET /api/achievements
export const getAchievements = async (req, res) => {
  try {
    let a = await Achievement.findOne({ studentId: req.user._id }).lean();
    if (!a) {
      // return some defaults
      a = { tokens: 0, badges: [], rank: 0, progress: 0 };
    }
    res.json(a);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/achievements (create/update)
export const updateAchievements = async (req, res) => {
  try {
    const payload = req.body;
    const updated = await Achievement.findOneAndUpdate({ studentId: req.user._id }, { $set: payload }, { upsert: true, new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
