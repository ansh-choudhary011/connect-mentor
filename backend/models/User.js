import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["student", "mentor", "admin"],
      default: "student",
    },

    // Mentor Fields
     domain: {
      type: String, // NEW FIELD (AI, Web Dev, Blockchain etc.)
      default: "",
    },
    expertise: {
      type: [String], // Array instead of single string (VERY IMPORTANT)
      default: [],
    },
    yearsOfExperience: {
      type: Number,
      default: 0,
    },
    verified: {
      type: Boolean,
      default: false,
    },

    // Student Fields
    interests: {
      type: [String],
      default: [],
    },
    gradeLevel: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;