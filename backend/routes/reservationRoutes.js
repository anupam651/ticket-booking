const express = require("express");

const router = express.Router();

const {
  reserveSeats,
  confirmBooking,
} = require("../controllers/reservationController");

router.post("/reserve", reserveSeats);

router.post("/book", confirmBooking);

module.exports = router;