require("dotenv").config();

const http = require("http");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const initSocket = require("./socket");
const logger = require("./utils/logger");
const requestLogger = require("./middleware/requestLogger");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const statsRoutes = require("./routes/statsRoutes");
const quoteRoutes = require("./routes/quoteRoutes");
const hiveRoutes = require("./routes/hiveRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed frontends, e.g. CLIENT_URL=http://localhost:5173,https://focusbee.netlify.app
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""));

const isAllowedOrigin = (origin) => !origin || allowedOrigins.includes(origin);

app.use(
  cors({
    origin: (origin, cb) => {
      if (isAllowedOrigin(origin)) return cb(null, true);
      const err = new Error("This website is not allowed to use the API");
      err.statusCode = 403;
      cb(err);
    },
  })
);
app.use(express.json());
app.use(requestLogger);

app.get("/api/status", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FocusBee backend is running. Stay focused 🐝",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/hive", hiveRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

const httpServer = http.createServer(app);
initSocket(httpServer, isAllowedOrigin);

const start = async () => {
  await connectDB();
  httpServer.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    logger.info(`Server started on port ${PORT} (process id: ${process.pid})`);
  });
};

start().catch((err) => {
  console.error("Failed to start server:", err.message);
  logger.error(`Failed to start server: ${err.message}`);
  process.exit(1);
});

process.on("uncaughtException", (err) => {
  logger.error(`Uncaught exception: ${err.message}`);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error(`Unhandled rejection: ${reason}`);
  process.exit(1);
});

process.on("SIGINT", () => {
  logger.info("Server stopped by user (SIGINT)");
  httpServer.close(() => process.exit(0));
});
