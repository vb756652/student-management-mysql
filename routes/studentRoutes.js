const express = require("express");
const db = require("../models/db");
const router = express.Router();

router.get("/dashboard", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    res.render("dashboard", { students: result });
  });
});

router.get("/add", (req, res) => {
  res.render("addStudent");
});

router.post("/add", (req, res) => {
  const { name, age, course } = req.body;
  db.query(
    "INSERT INTO students (name, age, course) VALUES (?, ?, ?)",
    [name, age, course],
    () => res.redirect("/dashboard")
  );
});

module.exports = router;