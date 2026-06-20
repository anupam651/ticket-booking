import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SeatGrid from "../componenets/SeatGrid";
import API from "../services/api";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState({});
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    fetchEventDetails();
  }, []);

  const fetchEventDetails = async () => {
    try {
      const res = await API.get(`/events/${id}`);

      setEvent(res.data.event);
      setSeats(res.data.seats);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSeatClick = (seatNumber) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(
        selectedSeats.filter(
          (seat) => seat !== seatNumber
        )
      );
    } else {
      setSelectedSeats([
        ...selectedSeats,
        seatNumber,
      ]);
    }
  };

  const reserveSeats = async () => {
    try {
      const res = await API.post(
        "/reservations/reserve",
        {
          userId: "user123", // temporary
          eventId: id,
          seatNumbers: selectedSeats,
        }
      );

      alert("Seats Reserved Successfully");

      console.log(res.data);

      fetchEventDetails(); // refresh seat statuses
      setSelectedSeats([]);
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to reserve seats"
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        {event.name}
      </h1>

      <SeatGrid
        seats={seats}
        selectedSeats={selectedSeats}
        handleSeatClick={handleSeatClick}
      />

      <div className="mt-8 bg-white p-5 rounded-xl shadow">
        <h3 className="font-semibold text-lg">
          Selected Seats
        </h3>

        <p className="mt-2 text-blue-600">
          {selectedSeats.length > 0
            ? selectedSeats.join(", ")
            : "No seat selected"}
        </p>

        <button
          onClick={reserveSeats}
          disabled={selectedSeats.length === 0}
          className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
        >
          Reserve Seats
        </button>
      </div>
    </div>
  );
}

export default EventDetails;