const express = require("express");
const router = express.Router();
const Calendar = require("../models/Calendar");

// CREATE
router.post("/", async (req, res) => {
  const newData = new Calendar(req.body);
  await newData.save();
  res.json(newData);
});

// GET ALL
router.get("/", async (req, res) => {
  const data = await Calendar.find();
  res.json(data);
});


router.get("/:id", async (req, res) => {
  const data = await Calendar.findById(req.params.id);
  res.json(data);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Calendar.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Calendar.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;