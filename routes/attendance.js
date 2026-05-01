const router = require("express").Router();
const Attendance = require("../models/Attendance");

// login
router.post("/login", async (req, res) => {
  const existing = await Attendance.findOne({
    userId: req.body.userId,
    logout: null
  });

  if (existing) return res.send(existing);

  const data = await Attendance.create({
    userId: req.body.userId,
    login: new Date()
  });

  res.send(data);
});

// logout
router.post("/logout/:id", async (req, res) => {
  const rec = await Attendance.findById(req.params.id);
  rec.logout = new Date();
  rec.hours = (rec.logout - rec.login) / 3600000;
  await rec.save();
  res.send(rec);
});

// monthly
router.get("/:userId", async (req, res) => {
  const data = await Attendance.find({ userId: req.params.userId });
  res.send(data);
});

module.exports = router;