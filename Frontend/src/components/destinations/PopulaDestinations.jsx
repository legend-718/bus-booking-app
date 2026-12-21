import destinations from "../../data/destinations";
import DestinationCard from "./DestinationCard";

export default function PopularDestinations() {
  return (
    <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Popular Destinations
          </h2>
        </div>

        <p className="mt-2 text-gray-500">
          Explore the most popular destination in Cambodia.
        </p>

        {/* Card */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
        
      </div>
    </section>
  );
}
