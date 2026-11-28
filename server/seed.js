// Run once:  npm run seed
// Creates the admin account and a few starter quotes.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Quote = require("./models/Quote");

const quotes = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
  { text: "Small steps every day add up to big results.", author: "FocusBee" },
  { text: "Do the hard thing first. The rest of the day gets easier.", author: "FocusBee" },
  { text: "You do not have to see the whole staircase, just take the first step.", author: "Martin Luther King Jr." },
  { text: "Don't watch the clock. Do what it does. Keep going.", author: "Sam Levenson" },
  { text: "A bee does not stop for distractions. It stops when the flower is done.", author: "FocusBee" },
];

const run = async () => {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || "admin@focusbee.com").toLowerCase();
  const exists = await User.findOne({ email });
  if (exists) {
    console.log(`Admin already exists: ${email}`);
  } else {
    await User.create({
      name: "Queen Bee",
      email,
      password: process.env.ADMIN_PASSWORD || "Admin@12345",
      role: "admin",
    });
    console.log(`Admin created: ${email}`);
  }

  if ((await Quote.countDocuments()) === 0) {
    await Quote.insertMany(quotes);
    console.log(`Added ${quotes.length} quotes`);
  } else {
    console.log("Quotes already exist, skipped");
  }

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
