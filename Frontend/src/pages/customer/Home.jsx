import PopularDestinations from "../../components/destinations/PopulaDestinations";
import WhyChooseUs from "../../components/ui/WhyChooseUs";
import TripSearchForm from "../../components/trips/TripSearchForm";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">

          {/* Hero Content */}
          <div className="max-w-2xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Traval with comfort.
              <span className="text-blue-400">Go anywhere.</span>
            </h1>

            <p className="text-slate-300 mt-6 text-lg">
              Find your destination, book your seat, and enjoy a comfortable
              journey with us.
            </p>
          </div>

          {/* Search form */}
          <TripSearchForm/>

          
        </div>
      </section>
  
      {/** Introdution Section */}
      <section className="text-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-900">Explore Combodia</h2>

        <p className="text-slate-600 mt-4 max-w-2xl">
          Discover destinations across Cambodia and plan your next journey with
          ease.
        </p>
      </section>

      <div>
        <PopularDestinations/>
      </div>

      <div>
        <WhyChooseUs/>
      </div>
    </div>
  );
}
