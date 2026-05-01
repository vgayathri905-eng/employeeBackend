const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  userId: String,
  totalHours: Number,
  salary: Number,
  lop: Number,
  overtime: Number,
  netPay: Number,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Payroll", schema);