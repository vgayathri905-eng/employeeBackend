const router = require("express").Router();
const Request = require("../models/Request");
const Asset = require("../models/Asset");


// ✅ 1. CREATE REQUEST
router.post("/", async (req, res) => {
  try {
    const { userId, assetId } = req.body;

    if (!userId || !assetId)
      return res.status(400).send("userId & assetId required");

    // Prevent duplicate pending request
    const existing = await Request.findOne({
      userId,
      assetId,
      status: "pending"
    });

    if (existing)
      return res.send("Request already pending");

    const data = await Request.create({ userId, assetId });

    res.send(data);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// ✅ 2. GET ALL REQUESTS (ADMIN)
router.get("/", async (req, res) => {
  try {
    const data = await Request.find();
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


// ✅ 3. APPROVE REQUEST
router.post("/approve/:id", async (req, res) => {
  try {
    const r = await Request.findById(req.params.id);

    if (!r) return res.status(404).send("Request not found");

    if (r.status !== "pending")
      return res.send("Already processed");

    // update request
    r.status = "approved";
    await r.save();

    // assign asset
    const asset = await Asset.findById(r.assetId);

    if (!asset) return res.status(404).send("Asset not found");

    asset.status = "assigned";
    asset.assignedTo = r.userId;

    await asset.save();

    res.send(r);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// ❌ 4. REJECT REQUEST
router.post("/reject/:id", async (req, res) => {
  try {
    const r = await Request.findById(req.params.id);

    if (!r) return res.status(404).send("Request not found");

    if (r.status !== "pending")
      return res.send("Already processed");

    r.status = "rejected";
    await r.save();

    res.send(r);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// 🔁 5. RETURN ASSET
router.post("/return/:id", async (req, res) => {
  try {
    const r = await Request.findById(req.params.id);

    if (!r) return res.status(404).send("Request not found");

    if (r.status !== "approved")
      return res.send("Only approved assets can be returned");

    r.status = "returned";
    await r.save();

    const asset = await Asset.findById(r.assetId);

    if (asset) {
      asset.status = "available";
      asset.assignedTo = null;
      await asset.save();
    }

    res.send(r);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


module.exports = router;