import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import mentorRoutes from "./routes/mentorRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import resourcesRoutes from "./routes/resourcesRoutes.js";
import notificationsRoutes from "./routes/notificationsRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import achievementRoutes from "./routes/achievementRoutes.js";
import connectionRoutes from "./routes/connectionRoutes.js";

// ===============================
// 🔹 INITIAL SETUP
// ===============================

dotenv.config();
connectDB();

const app = express();

// ===============================
// 🔹 MIDDLEWARE
// ===============================

app.use(
  cors({
    origin: "http://localhost:3000", // React frontend
    credentials: true,
  })
);

app.use(express.json());

// ===============================
// 🔹 API ROUTES
// ===============================

app.use("/api/auth", authRoutes);
app.use("/api/mentors", mentorRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/resources", resourcesRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/requests", connectionRoutes);
app.use("/api/connections", connectionRoutes);

// ===============================
// 🔹 TEST ROUTE
// ===============================

app.get("/", (req, res) => {
  res.send("API is running...");
});

// ===============================
// 🔥 SOCKET.IO SETUP
// ===============================

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Store online users (userId -> socketId)
const onlineUsers = new Map();

// Make available inside controllers
app.set("io", io);
app.set("onlineUsers", onlineUsers);

// Handle socket connections
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // User joins with their ID
  socket.on("join", (userId) => {
    if (!userId) return;

    onlineUsers.set(userId, socket.id);
    console.log("User joined:", userId);
  });

  // Typing indicator
  socket.on("typing", ({ to }) => {
    const receiverSocketId = onlineUsers.get(to);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("typing");
    }
  });

  // Stop typing
  socket.on("stopTyping", ({ to }) => {
    const receiverSocketId = onlineUsers.get(to);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("stopTyping");
    }
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
  });
});

// ===============================
// 🔹 START SERVER
// ===============================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});