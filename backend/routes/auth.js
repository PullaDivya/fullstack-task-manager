const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Login API
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length > 0) {
      res.json({ message: "Login successful", user: results[0] });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});


router.post("/register", (req, res) => {
  const { email, password } = req.body;

  // validation
  if (!email || !password) {
    return res.json({ message: "All fields are required" });
  }

  // check if user exists or not
  const checkUserSql = "SELECT * FROM users WHERE email = ?";
  db.query(checkUserSql, [email], (err, results) => {
    if (err) {
      console.error(err);
      return res.json({ message: "Server error" });
    }

    if (results.length > 0) {
      return res.json({ message: "User already exists" });
    }

    // insert new user
    const insertSql = "INSERT INTO users (email, password) VALUES (?, ?)";
    db.query(insertSql, [email, password], (err) => {
      if (err) {
        console.error(err);
        return res.json({ message: "Registration failed" });
      }

      res.json({ message: "Registration successful" });
    });
  });
});

// DELETE USER COMPLETELY
router.delete("/delete/:userId", (req, res) => {
  const userId = req.params.userId;

  // delete tasks first
  const deleteTasks = "DELETE FROM tasks WHERE user_id = ?";
  db.query(deleteTasks, [userId], (err) => {
    if (err) return res.status(500).json(err);

    // then delete user
    const deleteUser = "DELETE FROM users WHERE id = ?";
    db.query(deleteUser, [userId], (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ message: "User deleted successfully" });
    });
  });
});

// GET ALL USERS
router.get("/users", (req, res) => {
  const sql = "SELECT id, email FROM users";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


// ✅ GET SINGLE USER BY ID
router.get("/user/:userId", (req, res) => {
  const sql = "SELECT id, email FROM users WHERE id = ?";
  db.query(sql, [req.params.userId], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(results[0]);
  });
});




module.exports = router;


