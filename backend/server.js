const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());

// ✅ Parse JSON ONLY for POST, PUT, DELETE
app.use((req, res, next) => {
  if (req.method === "GET") {
    return next(); // skip JSON parsing for GET
  }
  bodyParser.json()(req, res, next);
});

require("./config/db");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Manager API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

