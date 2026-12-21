import { Ticket, ShieldCheck, Headset } from "lucide-react";

const icons = {
  ticket: Ticket,
  "shield-check": ShieldCheck,
  headset: Headset,
};

export default function FeatureCard({ feature }) {
  const Icon = icons[feature.icon];

  if(!Icon) return null;
  return (
    <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        <Icon size={28} />
      </div>

      <div className="mb-2 text-lg font-semibold text-gray-800">
        {feature.title}
      </div>

      <p className="text-sm text-gray-500">
        {feature.description}
      </p>
    </div>
  );
}
