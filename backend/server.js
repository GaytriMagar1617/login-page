const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const db = require("./db");

const app = express();   // ✅ FIRST create app

// Middleware
app.use(cors());         // ✅ THEN use it
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("🚀 Server is running successfully!");
});

// LOGIN ROUTE
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, result) => {
        if (err) {
            return res.send("❌ Server error");
        }

        if (result.length > 0) {
            res.send("✅ Login successful");
        } else {
            res.send("❌ Invalid username or password");
        }
    });
});

// Start server
app.listen(5000, () => {
    console.log("Server started on http://localhost:5000");
});