import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  date: String,
  secured: { type: Boolean, default: false },
  url: String,
}, { timestamps: true });

export default mongoose.model("Resource", resourceSchema);
