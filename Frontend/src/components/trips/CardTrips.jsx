import { BusFront, MapPin, Clock } from "lucide-react";

function TripCard({ trip }) {
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      {/* Bus Information */}
      <div className="mb-4 flex items-center gap-3">
        <BusFront size={24} className="text-blue-600" />

        <div>
          <h3 className="font-semibold">{trip.bus_number}</h3>
          <p className="text-sm text-gray-500">{trip.bus_type}</p>
        </div>

        <span className="ml-auto rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
          {trip.status}
        </span>
      </div>

      {/* Route Information */}
      <div className="flex items-center justify-between gap-4">

        {/* Departure */}
        <div>
          <div className="flex items-center gap-2 text-gray-500">
            <MapPin size={16} />
            <span className="text-sm">From</span>
          </div>

          <h4 className="font-medium">
            {trip.departure_station}
          </h4>

          <div className="mt-2 flex items-center gap-2">
            <Clock size={16} className="text-gray-500" />
            <span className="font-semibold">
              {formatTime(trip.departure_time)}
            </span>
          </div>
        </div>

        {/* Route Line */}
        <div className="flex flex-1 items-center">
          <div className="h-px flex-1 bg-gray-300"></div>
          <BusFront size={20} className="mx-2 text-blue-600" />
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        {/* Arrival */}
        <div className="text-right">
          <div className="flex items-center justify-end gap-2 text-gray-500">
            <span className="text-sm">To</span>
            <MapPin size={16} />
          </div>

          <h4 className="font-medium">
            {trip.arrival_station}
          </h4>

          <div className="mt-2 flex items-center justify-end gap-2">
            <Clock size={16} className="text-gray-500" />
            <span className="font-semibold">
              {formatTime(trip.arrival_time)}
            </span>
          </div>
        </div>

      </div>

      {/* Price */}
      <div className="mt-5 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Trip Price</p>
            <p className="text-2xl font-bold text-blue-600">
              ${trip.price}
            </p>
          </div>

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            Book Now
          </button>
        </div>
      </div>

    </div>
  );
}

export default TripCard;