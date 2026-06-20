const Seat = require("../models/Seat");
const Reservation = require("../models/Reservation");

const reserveSeats = async (
  req,
  res
) => {
  try {
    const {
      userId,
      eventId,
      seatNumbers,
    } = req.body;

    const seats = await Seat.find({
      eventId,
      seatNumber: {
        $in: seatNumbers,
      },
      status: "available",
    });

    if (
      seats.length !==
      seatNumbers.length
    ) {
      return res.status(400).json({
        message:
          "Some seats are unavailable",
      });
    }

    await Seat.updateMany(
      {
        eventId,
        seatNumber: {
          $in: seatNumbers,
        },
      },
      {
        status: "reserved",
      }
    );

    const reservation =
      await Reservation.create({
        userId,
        eventId,
        seatNumbers,
        expiresAt:
          new Date(
            Date.now() +
              10 * 60 * 1000
          ),
      });

    res.status(200).json(
      reservation
    );
  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};

const confirmBooking =
  async (req, res) => {
    try {
      const {
        reservationId,
      } = req.body;

      const reservation =
        await Reservation.findById(
          reservationId
        );

      if (!reservation) {
        return res
          .status(404)
          .json({
            message:
              "Reservation not found",
          });
      }

      await Seat.updateMany(
        {
          eventId:
            reservation.eventId,
          seatNumber: {
            $in:
              reservation.seatNumbers,
          },
        },
        {
          status:
            "booked",
        }
      );

      await Reservation.findByIdAndDelete(
        reservationId
      );

      res.status(200).json({
        success: true,
        message:
          "Booking Successful",
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

module.exports = {
  reserveSeats,
  confirmBooking,
};