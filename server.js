const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
// const bodyParser = require("body-parser");
const app = express();
const PORT = 5000;

// Middleware
// app.use(bodyParser.json());
app.use(cors());
app.use(express.json());

//  MySQL connection settings
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // leave empty for XAMPP default
  database: "userdb", // replace with your database name
  
});


//  Create database if it doesn't exist
db.query("CREATE DATABASE IF NOT EXISTS MyDatabase", (err) => {
  if (err) {
    console.error("Error creating database:", err.message);
  } else {
    console.log("Database created or already exists.");
  }
});



//  Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("MySQL Connection Failed:", err.message);
    return;
  }
  console.log(" Connected to MySQL (XAMPP)");
});

//  Home route
app.get("/", (req, res) => {
  res.send("Welcome to Node + MySQL (XAMPP) API");
});

//  GET all users
app.get("/users", (req, res) => {
  const query = "SELECT * FROM users";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//  POST new user
app.post("/users", (req, res) => {
  const { name } = req.body;
  const query = "INSERT INTO users (name) VALUES (?)";
  db.query(query, [name], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User added!", id: result.insertId });
  });
});

//  DELETE a user by ID
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM users WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User deleted!" });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
