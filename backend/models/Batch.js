const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema({
  batchName: String,
  course: String,
  semester: Number,
  dates: {
  semesterStart: Date,
  pt1: Date,
  pt2: Date,
  examStart: Date,
  examEnd: Date,
  holidays: [
    { name: String, date: Date }
  ],
  events: [
    { name: String, date: Date }
  ]
}
});

module.exports = mongoose.model("Batch", batchSchema);
