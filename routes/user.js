const router = require("express").Router();
const User = require("../models/User");

// signup
router.post("/", async (req, res) => {
  const data = await User.create(req.body);
  res.send(data);
});

// login
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(404).send("User not found");

  res.send(user);
});

// get users
router.get("/", async (req, res) => {
  const data = await User.find();
  res.send(data);
});

module.exports = router;