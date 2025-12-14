const express = require("express");
const db = require("../database");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// GET all notes
router.get("/", authMiddleware, (req, res) => {
  db.all(
    "SELECT * FROM notes WHERE userId = ? AND isDeleted = 0",
    [req.userId],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Error fetching notes" });
      res.json(rows);
    }
  );
});

// CREATE note
router.post("/", authMiddleware, (req, res) => {
  const { title, synopsis, content } = req.body;
  const now = new Date().toISOString();
  db.run(
    "INSERT INTO notes (userId, title, synopsis, content, dateCreated, lastUpdated) VALUES (?, ?, ?, ?, ?, ?)",
    [req.userId, title, synopsis, content, now, now],
    function (err) {
      if (err) return res.status(500).json({ message: "Error creating note" });
      res.json({ id: this.lastID, title, synopsis, content, dateCreated: now, lastUpdated: now });
    }
  );
});

// DELETE note 
router.delete("/:id", authMiddleware, (req, res) => {
  db.run(
    "UPDATE notes SET isDeleted = 1 WHERE id = ? AND userId = ?",
    [req.params.id, req.userId],
    function (err) {
      if (err) return res.status(500).json({ message: "Error deleting note" });
      res.json({ message: "Note deleted" });
    }
  );
});

module.exports = router;
