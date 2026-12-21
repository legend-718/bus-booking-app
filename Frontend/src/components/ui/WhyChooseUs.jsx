import features from "../../data/features";
import FeatureCard from "./FeatureCard";

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Why Choose Us
          </h2>
        </div>

        <p className="mt-2 text-gray-500">
          Book your bus ticket easily, travel safely, and get help whenever you need it.
        </p>

        {/* Card */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
        
      </div>
    </section>
  )
}
