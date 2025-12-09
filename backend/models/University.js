const mongoose = require("mongoose");
const UniversitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  stateProvince: { type: String, default: null },
  alphaTwoCode: { type: String },
  domains: [String],
  webPages: [String],
});
module.exports = mongoose.model("University", UniversitySchema);