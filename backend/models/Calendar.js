const mongoose = require("mongoose");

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
});

module.exports = mongoose.model("Calendar", calendarSchema);