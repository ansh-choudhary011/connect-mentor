import User from "../models/User.js";

export const getMentors = async (req, res) => {
  try {
    const mentors = await User.find({ role: "mentor" })
      .select("-password")
      .lean();

    res.json(mentors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
