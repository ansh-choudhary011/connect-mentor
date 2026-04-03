import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  mentor: String,
  feedback: String,
  rating: Number,
  date: String,
}, { timestamps: true });

export default mongoose.model("Feedback", feedbackSchema);
