import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  tokens: { type: Number, default: 0 },
  badges: { type: [String], default: [] },
  rank: { type: Number, default: 0 },
  progress: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Achievement", achievementSchema);
