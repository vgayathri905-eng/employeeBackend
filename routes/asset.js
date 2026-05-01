const router = require("express").Router();
const Asset = require("../models/Asset");

// add
router.post("/", async (req, res) => {
  const data = await Asset.create(req.body);
  res.send(data);
});

// get
router.get("/", async (req, res) => {
  const data = await Asset.find();
  res.send(data);
});

// update
router.put("/:id", async (req, res) => {
  const data = await Asset.findByIdAndUpdate(req.params.id, req.body);
  res.send(data);
});

// delete
router.delete("/:id", async (req, res) => {
  await Asset.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// my assets
router.get("/my/:userId", async (req, res) => {
  const data = await Asset.find({ assignedTo: req.params.userId });
  res.send(data);
});

module.exports = router;