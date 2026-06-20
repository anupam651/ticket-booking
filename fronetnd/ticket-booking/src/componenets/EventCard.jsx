import { useNavigate } from "react-router-dom";

function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      <img
        src={event.image}
        alt={event.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {event.name}
        </h2>

        <p className="text-gray-500 mt-2">
          📍 {event.venue}
        </p>

        <p className="text-gray-500">
          📅 {event.date}
        </p>

        <button
          onClick={() =>
            navigate(`/event/${event._id}`)
          }
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Book Now
        </button>

      </div>
    </div>
  );
}

export default EventCard;