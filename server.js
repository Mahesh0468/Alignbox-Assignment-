require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// DB connection pool
const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/messages", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM messages ORDER BY created_at DESC LIMIT 20");
  res.json(rows);
});

app.post("/messages", async (req, res) => {
  const { author, content, is_anonymous } = req.body;
  if (!content) return res.status(400).json({ error: "Message cannot be empty" });

  await pool.query(
    "INSERT INTO messages (author, content, is_anonymous) VALUES (?, ?, ?)",
    [author || "Anonymous", content, is_anonymous ? 1 : 0]
  );
  res.json({ success: true });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});