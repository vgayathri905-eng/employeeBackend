const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  status: { type: String, default: "available" },
  assignedTo: String
}, { timestamps: true });

module.exports = mongoose.model("Asset", schema);