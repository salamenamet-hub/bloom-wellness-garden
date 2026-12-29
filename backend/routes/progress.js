
const express = require("express");
const db = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

// GET today's wellness progress
router.get("/", verifyToken, (req, res) => {
  const sql = `
    SELECT water_glasses, meditation_minutes, progress_date
    FROM wellness_progress
    WHERE user_id = ? AND progress_date = CURDATE()
  `;

  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Could not load wellness progress."
      });
    }

    res.json(results[0] || {
      water_glasses: 0,
      meditation_minutes: 0
    });
  });
});

// SAVE today's wellness progress
router.post("/", verifyToken, (req, res) => {
  const { waterGlasses, meditationMinutes } = req.body;

  if (
    !Number.isInteger(waterGlasses) ||
    waterGlasses < 0 ||
    waterGlasses > 8 ||
    !Number.isInteger(meditationMinutes) ||
    meditationMinutes < 0
  ) {
    return res.status(400).json({
      message: "Invalid wellness progress values."
    });
  }

  const sql = `
    INSERT INTO wellness_progress
      (user_id, water_glasses, meditation_minutes, progress_date)
    VALUES (?, ?, ?, CURDATE())
    ON DUPLICATE KEY UPDATE
      water_glasses = VALUES(water_glasses),
      meditation_minutes = VALUES(meditation_minutes)
  `;

  db.query(
    sql,
    [req.user.id, waterGlasses, meditationMinutes],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Could not save wellness progress."
        });
      }

      res.json({
        message: "Wellness progress saved! 🌸"
      });
    }
  );
});

module.exports = router;
