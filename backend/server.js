
require("dotenv").config();

const express = require("express");
const cors = require("cors");

require("./db");

const authRoutes = require("./routes/auth");
const journalRoutes = require("./routes/journal");
const progressRoutes = require("./routes/progress");
const adminRoutes = require("./routes/admin");

const {
  verifyToken,
  verifyAdmin
} = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Homepage health check
app.get("/", (req, res) => {
  res.json({
    message: "Bloom API is running successfully! 🌸"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/journal", journalRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    message: "Welcome to Bloom! 🌸",
    user: req.user
  });
});

app.get("/api/admin", verifyToken, verifyAdmin, (req, res) => {
  res.json({
    message: "Welcome, Bloom administrator! 🌷"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Bloom API is running on port ${PORT}`);
});

