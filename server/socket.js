const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const ACHIEVEMENTS = require("./utils/achievements");
const events = require("./utils/events");
const logger = require("./utils/logger");
const { getTotals } = require("./services/statsService");

const initSocket = (httpServer, isAllowedOrigin) => {
  const io = new Server(httpServer, {
    cors: { origin: (origin, cb) => cb(null, isAllowedOrigin(origin)) },
  });

  // Only logged-in users can connect.
  io.use((socket, next) => {
    try {
      const decoded = jwt.verify(
        socket.handshake.auth.token,
        process.env.JWT_ACCESS_SECRET
      );
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error("Unauthorized"));
    }
  });

  // Each user joins a private room, so updates only reach their own screens.
  io.on("connection", (socket) => {
    socket.join(`user:${socket.userId}`);
    logger.info(`Socket connected for user ${socket.userId}`);
  });

  // Unlock new achievements and tell the browser.
  const checkAchievements = async (userId, session) => {
    try {
      const user = await User.findById(userId);
      if (!user) return;

      const day = session ? session.day : undefined;
      const totals = await getTotals(userId, day);
      const unlocked = ACHIEVEMENTS.filter(
        (a) => !user.achievements.includes(a.key) && a.check(totals, session)
      );

      if (unlocked.length > 0) {
        await User.updateOne(
          { _id: userId },
          { $addToSet: { achievements: { $each: unlocked.map((a) => a.key) } } }
        );
      }

      const room = `user:${userId}`;
      io.to(room).emit("stats:updated");
      unlocked.forEach((a) =>
        io.to(room).emit("achievement:unlocked", { key: a.key, icon: a.icon, label: a.label })
      );
    } catch (err) {
      logger.error(`Achievement check failed: ${err.message}`);
    }
  };

  // EventEmitter: controllers announce, this file reacts.
  events.on("session:saved", ({ userId, session }) => checkAchievements(userId, session));
  events.on("tasks:changed", ({ userId }) => checkAchievements(userId, null));
  events.on("stats:changed", ({ userId }) => io.to(`user:${userId}`).emit("stats:updated"));

  return io;
};

module.exports = initSocket;
