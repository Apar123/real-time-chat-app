import express from "express";
import pool from "../db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { sender_id, receiver_id, message } = req.body;

  const result = await pool.query(
    "INSERT INTO messages(sender_id, receiver_id, message) VALUES($1,$2,$3) RETURNING *",
    [sender_id, receiver_id, message]
  );

  res.json(result.rows[0]);
});

export default router;
