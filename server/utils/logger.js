const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "..", "logs");
const logFile = path.join(logDir, "focusbee.log");

try {
  if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
} catch (err) {
  console.error("Could not create log folder:", err.message);
}

const writeLog = (level, message) => {
  const line = `[${new Date().toISOString()}] [${level}] ${message}\n`;
  fs.appendFile(logFile, line, (err) => {
    if (err) console.error("Could not write to log file:", err.message);
  });
};

module.exports = {
  info: (message) => writeLog("INFO", message),
  error: (message) => writeLog("ERROR", message),
};
