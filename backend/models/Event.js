const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    name: String,

    venue: String,

    dateTime: Date,

    image: String,

    totalSeats: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Event",
  eventSchema
);