const express = require("express");
const router = express.Router();

const Calendar = require("../models/Calendar");
const Holiday = require("../models/Holiday");
const Event = require("../models/Event");

router.get("/", async (req, res) => {
  try {
    const { program, batch } = req.query;

    const academics = await Calendar.find({ program, batch })
      .sort({ createdAt: -1 })
      .limit(3);

    const holidays = await Holiday.find()
      .sort({ createdAt: -1 })
      .limit(3);

    const events = await Event.find()
      .sort({ createdAt: -1 })
      .limit(3);

    res.json({
      academics,
      holidays,
      events
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;