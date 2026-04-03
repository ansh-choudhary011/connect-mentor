import Resource from "../models/Resource.js";

// GET /api/resources
export const getResources = async (req, res) => {
  try {
    const resources = await Resource.find({ studentId: req.user._id }).lean();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/resources (basic create)
export const addResource = async (req, res) => {
  try {
    const { name, url, secured } = req.body;
    const resource = await Resource.create({
      studentId: req.user._id,
      name,
      url,
      secured: !!secured,
      date: new Date().toISOString().split("T")[0],
    });
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
