require("dotenv").config();
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const University = require("../models/University");
const MONGO_URI = process.env.MONGO_URI;
async function connectDB() {
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
}
async function ingest() {
  try {
    await connectDB();
    const filePath = path.join(__dirname, "..", "data", "universities.json");
    if (!fs.existsSync(filePath)) {
      console.error("universities.json not found at:", filePath);
      process.exit(1);
    }
    console.log("Reading data from:", filePath);
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);
    console.log(`Loaded ${data.length} universities from local JSON`);
    await University.deleteMany({});
    console.log("Old data cleared");
    const docs = data.map((u) => ({
      name: u.name,
      country: u.country,
      stateProvince: u["state-province"] || null,
      alphaTwoCode: u.alpha_two_code,
      domains: u.domains || [],
      webPages: u.web_pages || [],
    }));
    await University.insertMany(docs);
    console.log("Data ingested successfully into MongoDB");
    process.exit(0);
  } catch (err) {
    console.error("Error during ingestion:", err);
    process.exit(1);
  }
}
ingest();