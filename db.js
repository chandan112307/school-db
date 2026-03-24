const mysql = require("mysql2");
require("dotenv").config();

// Create connection pool using Railway DATABASE_URL
const db = mysql.createPool(process.env.DATABASE_URL);

// Optional: test connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to Railway MySQL");
    connection.release();
  }
});

module.exports = db;
