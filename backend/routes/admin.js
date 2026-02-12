const express = require("express");
const Batch = require("../models/Batch");
const Notification = require("../models/Notification");
const router = express.Router();

router.post("/add-batch", async (req, res) => {
  const batch = await Batch.create(req.body);

  await Notification.create({
    message: `Calendar updated for ${batch.batchName}`,
    role: "student"
  });

  await Notification.create({
    message: `Calendar updated for ${batch.batchName}`,
    role: "teacher"
  });

  res.send("Batch added successfully");
});

module.exports = router;
