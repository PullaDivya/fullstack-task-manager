const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE TASK
router.post("/create", (req, res) => {
  const { title, user_id } = req.body;

  if (!title || !user_id) {
    return res.status(400).json({ message: "Title and user_id required" });
  }

  const sql = "INSERT INTO tasks (title, user_id) VALUES (?, ?)";
  db.query(sql, [title, user_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task created", id: result.insertId });
  });
});

// GET TASKS BY USER
router.get("/user/:userId", (req, res) => {
  const sql = "SELECT * FROM tasks WHERE user_id = ?";
  db.query(sql, [req.params.userId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results); // 🔥 MUST return array
  });
});

// GET SINGLE TASK BY ID
router.get("/:taskId", (req, res) => {
  const sql = "SELECT tasks.id, tasks.title, tasks.user_id, users.email AS user_email FROM tasks LEFT JOIN users ON tasks.user_id = users.id WHERE tasks.id = ?";
  db.query(sql, [req.params.taskId], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0) return res.status(404).json({ message: "Task not found" });
    res.json(results[0]);
  });
});


// GET TASK ID & TITLE ONLY (for Postman)
router.get("/titles", (req, res) => {
  const sql = "SELECT id, title FROM tasks ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});





// DELETE TASK
router.delete("/delete/:taskId", (req, res) => {
  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [req.params.taskId], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task deleted" });
  });
});

// UPDATE TASK
router.put("/update/:taskId", (req, res) => {
  const { title } = req.body;
  const sql = "UPDATE tasks SET title = ? WHERE id = ?";
  db.query(sql, [title, req.params.taskId], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task updated" });
  });
});


//get tasks
router.get("/", (req, res) => {
  const sql = `
    SELECT tasks.id, tasks.title, tasks.user_id, users.email AS user_email
    FROM tasks
    LEFT JOIN users ON tasks.user_id = users.id
    ORDER BY tasks.id DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


module.exports = router;



