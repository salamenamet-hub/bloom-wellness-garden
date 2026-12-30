
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

// SIGN UP
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).json({
      message: "Please fill in all fields."
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters."
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO users (name, email, password, role, account_status)
      VALUES (?, ?, ?, 'user', 'pending')
    `;

    db.query(
      sql,
      [name.trim(), email.trim().toLowerCase(), hashedPassword],
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
              message: "This email is already registered."
            });
          }

          console.error("[SIGNUP] Database error:", err.message);
          return res.status(500).json({
            message: "Could not create account."
          });
        }

        res.status(201).json({
          message: "Account created! Please wait for administrator approval. 🌸",
          userId: result.insertId
        });
      }
    );
  } catch (error) {
    console.error("[SIGNUP] Error:", error.message);
    res.status(500).json({
      message: "Something went wrong."
    });
  }
});

// LOGIN WITH DIAGNOSTIC LOGS
router.post("/login", (req, res) => {
  console.log("[LOGIN 1] Login request received.");

  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).json({
      message: "Please enter your email and password."
    });
  }

  const sql = "SELECT * FROM users WHERE email = ?";

  console.log("[LOGIN 2] Starting database query.");

  db.query(sql, [email.trim().toLowerCase()], async (err, results) => {
    if (err) {
      console.error("[LOGIN ERROR] Database query failed:", err.message);
      return res.status(500).json({
        message: "Login error."
      });
    }

    console.log("[LOGIN 3] Database query completed.");

    if (results.length === 0) {
      console.log("[LOGIN] No matching user found.");
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const user = results[0];

    console.log("[LOGIN 4] User found. Checking password.");

    try {
      const isMatch = await bcrypt.compare(password, user.password);

      console.log("[LOGIN 5] Password comparison completed.");

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid email or password."
        });
      }

      if (user.account_status === "pending") {
        return res.status(403).json({
          message: "Your account is waiting for administrator approval."
        });
      }

      if (user.account_status === "rejected") {
        return res.status(403).json({
          message: "Your registration was not approved."
        });
      }

      console.log("[LOGIN 6] Creating authentication token.");

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      console.log("[LOGIN 7] Login completed successfully.");

      return res.json({
        message: "Login successful! 🌸",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      console.error("[LOGIN ERROR] Password or token error:", error.message);

      return res.status(500).json({
        message: "Something went wrong during login."
      });
    }
  });
});

module.exports = router;

  });
});

module.exports = router;
