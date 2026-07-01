import { useEffect, useState } from "react";
import EventCard from "../componenets/EventCard";
import API from "../services/api";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await API.get("/events");

      const formattedEvents = res.data.map((event) => {
        let image = "";

        switch (event.name) {
          case "IPL Final":
            image =
              "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e";
            break;

          case "Standup Comedy Night":
            image =
              "https://images.unsplash.com/photo-1527224857830-43a7acc85260";
            break;

          case "Rock Music Festival":
            image =
              "https://images.unsplash.com/photo-1501386761578-eac5c94b800a";
            break;

          default:
            image =
              "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f";
        }

        return {
          ...event,
          image,
        };
      });

      setEvents(formattedEvents);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Upcoming Events on next week
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard
            key={event._id}
            event={event}
          />
        ))}
      </div>
    </div>
  );
}

export default Events;