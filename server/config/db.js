const dns = require("dns");
const mongoose = require("mongoose");
const logger = require("../utils/logger");

// Some networks block the DNS lookup that Atlas "mongodb+srv" links need.
// Using public DNS servers avoids "querySrv ECONNREFUSED".
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to your .env file.");
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
  logger.info("MongoDB connected");
};

module.exports = connectDB;