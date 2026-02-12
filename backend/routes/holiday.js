const express = require("express");
const router = express.Router();
const Holiday = require("../models/Holiday");

router.post("/", async (req, res) => {
  const newData = new Holiday(req.body);
  await newData.save();
  res.json(newData);
});

router.get("/", async (req, res) => {
  const data = await Holiday.find();
  res.json(data);
});

router.get("/:id", async (req, res) => {
  const data = await Holiday.findById(req.params.id);
  res.json(data);
});

router.put("/:id", async (req, res) => {
  const updated = await Holiday.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Holiday.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;