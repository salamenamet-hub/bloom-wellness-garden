
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const authRoutes = require("./routes/auth");
const journalRoutes = require("./routes/journal");
const progressRoutes = require("./routes/progress");
const adminRoutes = require("./routes/admin");

const {
  verifyToken,
  verifyAdmin
} = require("./middleware/authMiddleware");

const app = express();

app.use(express.json());
app.use(cors());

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

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Bloom API is running on port ${PORT}`);
});
