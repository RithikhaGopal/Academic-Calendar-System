const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

/* =========================
   MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

/* =========================
   MONGODB CONNECTION
========================= */
mongoose.connect("mongodb://127.0.0.1:27017/academic_calendar")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

/* =========================
   SCHEMAS
========================= */

const calendarSchema = new mongoose.Schema({
  program: String,
  course: String,
  batch: String,
  semester: Number,

  semesterStart: String,
  internal1: String,
  internal2: String,
  projectReview: String,

  practicalStart: String,
  practicalEnd: String,

  examStart: String,
  examEnd: String,
  semesterEnd: String
}, { timestamps: true });

const holidaySchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String
}, { timestamps: true });

const eventSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String
}, { timestamps: true });

const notificationSchema = new mongoose.Schema({
  message: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

/* =========================
   MODELS
========================= */
const Calendar = mongoose.model("Calendar", calendarSchema);
const Holiday = mongoose.model("Holiday", holidaySchema);
const Event = mongoose.model("Event", eventSchema);
const Notification = mongoose.model("Notification", notificationSchema);

/* =========================
   TEST ROUTE
========================= */
app.get("/test", (req, res) => {
  res.send("SERVER RUNNING SUCCESSFULLY");
});

/* =========================================================
   ================= ACADEMIC CRUD =================
========================================================= */

// ADD
app.post("/api/calendar", async (req, res) => {
  try {
    const newData = new Calendar(req.body);
    await newData.save();

    await Notification.create({
      message: `New Academic Added → ${req.body.program} | ${req.body.batch} | Semester ${req.body.semester}`
    });

    res.json(newData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL
app.get("/api/calendar", async (req, res) => {
  try {
    const { program, batch } = req.query;

    let filter = {};
    if (program && batch) {
      filter = { program, batch };
    }

    const data = await Calendar.find(filter).sort({ semester: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BY ID
app.get("/api/calendar/:id", async (req, res) => {
  try {
    const data = await Calendar.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Not Found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/api/calendar/:id", async (req, res) => {
  try {
    const updated = await Calendar.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    await Notification.create({
      message: `Academic Updated → ${req.body.program} | ${req.body.batch} | Semester ${req.body.semester}`
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete("/api/calendar/:id", async (req, res) => {
  try {
    await Calendar.findByIdAndDelete(req.params.id);

    await Notification.create({
      message: "Academic Record Deleted"
    });

    res.json({ message: "Academic Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================================================
   ================= HOLIDAY CRUD =================
========================================================= */

// ADD
app.post("/api/holiday", async (req, res) => {
  try {
    const newHoliday = new Holiday(req.body);
    await newHoliday.save();

    await Notification.create({
      message: `New Holiday Added → ${req.body.name} (${req.body.from} to ${req.body.to})`
    });

    res.json(newHoliday);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL
app.get("/api/holiday", async (req, res) => {
  try {
    const data = await Holiday.find().sort({ from: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BY ID
app.get("/api/holiday/:id", async (req, res) => {
  try {
    const data = await Holiday.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Not Found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/api/holiday/:id", async (req, res) => {
  try {
    const updated = await Holiday.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    await Notification.create({
      message: `Holiday Updated → ${req.body.name}`
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete("/api/holiday/:id", async (req, res) => {
  try {
    await Holiday.findByIdAndDelete(req.params.id);

    await Notification.create({
      message: "Holiday Deleted"
    });

    res.json({ message: "Holiday Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================================================
   ================= EVENT CRUD =================
========================================================= */

// ADD
app.post("/api/event", async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    await newEvent.save();

    await Notification.create({
      message: `New Event Added → ${req.body.name} (${req.body.from} to ${req.body.to})`
    });

    res.json(newEvent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL
app.get("/api/event", async (req, res) => {
  try {
    const data = await Event.find().sort({ from: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BY ID
app.get("/api/event/:id", async (req, res) => {
  try {
    const data = await Event.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Not Found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/api/event/:id", async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    await Notification.create({
      message: `Event Updated → ${req.body.name}`
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete("/api/event/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);

    await Notification.create({
      message: "Event Deleted"
    });

    res.json({ message: "Event Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================================================
   ================= NOTIFICATIONS =================
========================================================= */

app.get("/api/notification", async (req, res) => {
  try {
    const data = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* =========================
   SERVER START
========================= */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});