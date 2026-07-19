const mysql = require("mysql2");

// Create connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Gaytri@1216", // your MySQL password
    database: "login_app"
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.log("❌ Database connection failed:", err);
    } else {
        console.log("✅ Connected to MySQL database");
    }
});

module.exports = db;