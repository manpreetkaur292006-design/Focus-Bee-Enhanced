const logger = require("../utils/logger");

const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    logger.info(
      `${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - startTime}ms)`
    );
  });

  next();
};

module.exports = requestLogger;
