import dotenv from "dotenv";
dotenv.config(); 

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import messageRoutes from "./config/routes/messageRoutes.js";
import pool from "../src/config/db.js";

pool.query("SELECT 1")
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch(err => console.error("❌ DB error", err));

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});


console.log("DB_PASSWORD type:", typeof process.env.DB_PASSWORD);
app.use(cors());
app.use(express.json());
app.use("/api/messages", messageRoutes);

app.get("/", (_, res) => {
  res.send("Server is running");
});

// Socket logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("send_message", (data) => {
    socket.broadcast.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Backend running on port 5000");
});
