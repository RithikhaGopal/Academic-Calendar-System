const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

router.post("/", async (req, res) => {
  const newData = new Event(req.body);
  await newData.save();
  res.json(newData);
});

router.get("/", async (req, res) => {
  const data = await Event.find();
  res.json(data);
});

router.get("/:id", async (req, res) => {
  const data = await Event.findById(req.params.id);
  res.json(data);
});

router.put("/:id", async (req, res) => {
  const updated = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;