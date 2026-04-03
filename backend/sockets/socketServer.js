import { Server } from "socket.io";
import Message from "../models/Message.js";

const userSocketMap = {}; // userId -> socketId

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:3000", // frontend URL
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // 🔹 Register user (mentor or student)
    socket.on("register", (userId) => {
      userSocketMap[userId] = socket.id;
      console.log("Registered user:", userId);
    });

    // 🔹 Send message (REAL-TIME)
    socket.on("sendMessage", async (data) => {
      try {
        const { senderId, receiverId, text } = data;

        // Save to DB
        const message = await Message.create({
          senderId,
          receiverId,
          text,
        });

        const formattedMessage = {
          sender: senderId,
          text: message.text,
          createdAt: message.createdAt,
        };

        // Send to receiver if online
        const receiverSocketId = userSocketMap[receiverId];
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("receiveMessage", formattedMessage);
        }

        // Send back to sender (for instant UI 2-way sync)
        socket.emit("receiveMessage", formattedMessage);
      } catch (error) {
        console.error("Socket message error:", error);
      }
    });

    // 🔹 Handle disconnect
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
      for (const userId in userSocketMap) {
        if (userSocketMap[userId] === socket.id) {
          delete userSocketMap[userId];
          break;
        }
      }
    });
  });

  return io;
};
