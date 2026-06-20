function SeatGrid({
  seats,
  selectedSeats,
  handleSeatClick,
}) {
  return (
    <div>

      <div className="flex justify-center mb-8">

        <div className="bg-gray-800 text-white px-16 py-2 rounded">
          SCREEN
        </div>

      </div>

      <div className="grid grid-cols-5 gap-4 justify-center">

        {seats.map((seat) => {

          const isSelected =
            selectedSeats.includes(
              seat.seatNumber
            );

          return (
            <button
              key={seat.seatNumber}
              disabled={
                seat.status !== "available"
              }
              onClick={() =>
                handleSeatClick(
                  seat.seatNumber
                )
              }
              className={`
                h-14 w-14 rounded-lg font-semibold text-white transition

                ${
                  isSelected
                    ? "bg-blue-600"
                    : ""
                }

                ${
                  !isSelected &&
                  seat.status ===
                    "available"
                    ? "bg-green-500 hover:bg-green-600"
                    : ""
                }

                ${
                  seat.status ===
                  "reserved"
                    ? "bg-yellow-500 cursor-not-allowed"
                    : ""
                }

                ${
                  seat.status ===
                  "booked"
                    ? "bg-red-500 cursor-not-allowed"
                    : ""
                }
              `}
            >
              {seat.seatNumber}
            </button>
          );
        })}
      </div>

      <div className="flex gap-6 justify-center mt-8">

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-green-500 rounded"></div>
          <span>Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-blue-600 rounded"></div>
          <span>Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-yellow-500 rounded"></div>
          <span>Reserved</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-red-500 rounded"></div>
          <span>Booked</span>
        </div>

      </div>

    </div>
  );
}

export default SeatGrid;