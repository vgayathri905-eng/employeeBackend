const router = require("express").Router();
const Payroll = require("../models/Payroll");
const Attendance = require("../models/Attendance");


// 🔥 GENERATE PAYROLL
router.post("/generate/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // check already exists
    const existing = await Payroll.findOne({ userId });
    if (existing) return res.send(existing);

    const records = await Attendance.find({ userId });

    let totalHours = 0;
    records.forEach(r => {
      if (r.hours) totalHours += r.hours;
    });

    const salary = 20000;
    const expected = 160;

    let lop = 0;
    let overtime = 0;

    if (totalHours < expected)
      lop = (expected - totalHours) * 100;
    else
      overtime = (totalHours - expected) * 100;

    const netPay = salary - lop + overtime;

    const data = await Payroll.create({
      userId,
      totalHours,
      salary,
      lop,
      overtime,
      netPay
    });

    res.send(data);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// 📊 GET PAYROLL
router.get("/:userId", async (req, res) => {
  const data = await Payroll.find({ userId: req.params.userId });
  res.send(data);
});


// ✅ APPROVE
router.post("/approve/:id", async (req, res) => {
  const data = await Payroll.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true }
  );
  res.send(data);
});

module.exports = router;