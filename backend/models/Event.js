const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Event", eventSchema);