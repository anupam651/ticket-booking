const Event = require("../models/Event");
const Seat = require("../models/Seat");

const getEvents = async (req, res) => {
  try {
    const events = await Event.find();

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getEventById = async (
  req,
  res
) => {
  try {
    const event = await Event.findById(
      req.params.id
    );

    const seats = await Seat.find({
      eventId: req.params.id,
    });

    res.status(200).json({
      event,
      seats,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createEvent = async (
  req,
  res
) => {
  try {
    const {
      name,
      venue,
      dateTime,
      image,
    } = req.body;

    const event =
      await Event.create({
        name,
        venue,
        dateTime,
        image,
        totalSeats: 25,
      });

    const seats = [];

    ["A", "B", "C", "D", "E"].forEach(
      (row) => {
        for (
          let i = 1;
          i <= 5;
          i++
        ) {
          seats.push({
            eventId: event._id,
            seatNumber: `${row}${i}`,
          });
        }
      }
    );

    await Seat.insertMany(seats);

    res.status(201).json({
      success: true,
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
};