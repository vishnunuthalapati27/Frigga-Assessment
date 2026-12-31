const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const skillRoutes = require("./routes/skillRoutes");
const careerRoutes = require("./routes/careerRoutes");
const roadmapRoutes = require("./routes/roadmapRoutes");
const goalRoutes = require("./routes/goalRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

function createApp({ clientUrl = process.env.CLIENT_URL || "http://localhost:5173" } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(cors({ origin: clientUrl, credentials: true }));
  app.use(express.json({ limit: "20kb" }));
  app.use(cookieParser());

  app.get("/api/health", (_req, res) => {
    res.json({ success: true, message: "SkillBridge API is healthy" });
  });
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/skills", skillRoutes);
  app.use("/api/careers", careerRoutes);
  app.use("/api/roadmaps", roadmapRoutes);
  app.use("/api/goals", goalRoutes);
  app.use("/api/assessments", assessmentRoutes);
  app.use("/api/resources", resourceRoutes);
  app.use("/api/analytics", analyticsRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
