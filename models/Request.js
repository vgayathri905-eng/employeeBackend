const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  userId: String,
  assetId: String,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Request", schema);