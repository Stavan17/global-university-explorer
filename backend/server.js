require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const University = require("./models/University");
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
app.get("/api/universities", async (req, res) => {
  try {
    const { country, stateProvince } = req.query;
    if (!country) {
      return res
        .status(400)
        .json({ message: "country query parameter is required" });
    }
    const query = {
      country: new RegExp(`^${country}$`, "i"), 
    };
    if (stateProvince && stateProvince !== "ALL") {
      query.stateProvince = stateProvince;
    }
    const universities = await University.find(query).sort({ name: 1 });
    res.json(universities);
  } catch (err) {
    console.error("Error fetching universities:", err);
    res.status(500).json({ message: "Server error" });
  }
});
app.get("/api/states", async (req, res) => {
  try {
    const { country } = req.query;
    if (!country) {
      return res
        .status(400)
        .json({ message: "country query parameter is required" });
    }
    const result = await University.aggregate([
      {
        $match: {
          country: new RegExp(`^${country}$`, "i"),
        },
      },
      {
        $group: {
          _id: "$stateProvince",
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);
    const states = result
      .map((item) => item._id)
      .filter((v) => v !== null && v !== "");
    res.json(states);
  } catch (err) {
    console.error("Error fetching states:", err);
    res.status(500).json({ message: "Server error" });
  }
});