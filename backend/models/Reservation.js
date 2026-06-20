const mongoose = require("mongoose");

const reservationSchema =
  new mongoose.Schema(
    {
      userId: String,

      eventId: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Event",
      },

      seatNumbers: [String],

      expiresAt: Date,
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Reservation",
  reservationSchema
);