
const express = require("express");
const db = require("../db");
const {
  verifyToken,
  verifyAdmin
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get pending registrations
router.get("/pending-users", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT id, name, email, created_at
    FROM users
    WHERE account_status = 'pending'
    AND role = 'user'
    ORDER BY created_at ASC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Could not load pending users."
      });
    }

    res.json(results);
  });
});

// Approve or reject a registration
router.patch("/users/:id/status", verifyToken, verifyAdmin, (req, res) => {
  const userId = Number(req.params.id);
  const { status } = req.body;

  if (!Number.isInteger(userId) || userId < 1) {
    return res.status(400).json({
      message: "Invalid user ID."
    });
  }

  if (!["approved", "rejected"].includes(status)) {
    return res.status(400).json({
      message: "Invalid account status."
    });
  }

  const sql = `
    UPDATE users
    SET account_status = ?
    WHERE id = ?
    AND account_status = 'pending'
    AND role = 'user'
  `;

  db.query(sql, [status, userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Could not update account."
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Pending account not found."
      });
    }

    res.json({
      message: `Account ${status} successfully.`
    });
  });
});

module.exports = router;
