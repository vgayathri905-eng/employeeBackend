const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  userId: String,
  login: Date,
  logout: Date,
  hours: Number
}, { timestamps: true });

module.exports = mongoose.model("Attendance", schema);