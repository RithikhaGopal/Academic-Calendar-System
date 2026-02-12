const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: {
    type: String,
    enum: ["admin", "student", "teacher"]
  }
});

module.exports = mongoose.model("User", userSchema);
