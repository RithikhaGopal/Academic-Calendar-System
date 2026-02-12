const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ["academic", "holiday", "event"],
        required: true
    },
    program: {
        type: String,
        required: true
    },
    batch: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    semester: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Notification", notificationSchema);