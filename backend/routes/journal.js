const express = require("express");
const db = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

const validMoods = ["Happy", "Calm", "Loved", "Sad", "Stressed"];

// CREATE - Add a journal entry
router.post("/", verifyToken, (req, res) => {
  const { title, content, mood, gratitude } = req.body;

  if (
    typeof title !== "string" ||
    typeof content !== "string" ||
    !title.trim() ||
    !content.trim()
  ) {
    return res.status(400).json({
      message: "Title and content are required."
    });
  }

  const selectedMood = validMoods.includes(mood) ? mood : "Happy";
  const gratitudeItems = Array.isArray(gratitude) ? gratitude : [];

  const sql = `
    INSERT INTO journal_entries
    (user_id, title, content, mood, gratitude)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      req.user.id,
      title.trim(),
      content.trim(),
      selectedMood,
      JSON.stringify(gratitudeItems)
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Could not save journal entry."
        });
      }

      res.status(201).json({
        message: "Journal entry saved! 🌸",
        entryId: result.insertId
      });
    }
  );
});

// READ - Get the logged-in user's journal entries
router.get("/", verifyToken, (req, res) => {
  const sql = `
    SELECT * FROM journal_entries
    WHERE user_id = ?
    ORDER BY entry_date DESC
  `;

  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Could not retrieve journal entries."
      });
    }

    res.json(results);
  });
});

// UPDATE - Edit a journal entry
router.put("/:id", verifyToken, (req, res) => {
  const { title, content, mood, gratitude } = req.body;
  const entryId = Number(req.params.id);

  if (!Number.isInteger(entryId) || entryId < 1) {
    return res.status(400).json({
      message: "Invalid journal entry ID."
    });
  }

  if (
    typeof title !== "string" ||
    typeof content !== "string" ||
    !title.trim() ||
    !content.trim()
  ) {
    return res.status(400).json({
      message: "Title and content are required."
    });
  }

  const selectedMood = validMoods.includes(mood) ? mood : "Happy";
  const gratitudeItems = Array.isArray(gratitude) ? gratitude : [];

  const sql = `
    UPDATE journal_entries
    SET title = ?, content = ?, mood = ?, gratitude = ?
    WHERE id = ? AND user_id = ?
  `;

  db.query(
    sql,
    [
      title.trim(),
      content.trim(),
      selectedMood,
      JSON.stringify(gratitudeItems),
      entryId,
      req.user.id
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Could not update journal entry."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Journal entry not found."
        });
      }

      res.json({
        message: "Journal entry updated! 🌷"
      });
    }
  );
});

// DELETE - Remove a journal entry
router.delete("/:id", verifyToken, (req, res) => {
  const entryId = Number(req.params.id);

  if (!Number.isInteger(entryId) || entryId < 1) {
    return res.status(400).json({
      message: "Invalid journal entry ID."
    });
  }

  const sql = `
    DELETE FROM journal_entries
    WHERE id = ? AND user_id = ?
  `;

  db.query(sql, [entryId, req.user.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Could not delete journal entry."
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Journal entry not found."
      });
    }

    res.json({
      message: "Journal entry deleted."
    });
  });
});

module.exports = router;
