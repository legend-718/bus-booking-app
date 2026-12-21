export default function DestinationCard({ destination }) {
  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      {/* img */}
      <div className="h-52 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Infomation */}
      <div className="p-4">
        <h3 className="mb-2 text-xl font-semibold text-gray-800">
          {destination.name}
        </h3>

        <p className="text-sm text-gray-500">{destination.description}</p>
      </div>
    </div>
  );
}
