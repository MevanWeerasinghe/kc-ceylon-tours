import Link from "next/link";
import { getPublicTours } from "@/lib/api";
import { TourCard } from "@/components/public/TourCard";

export const dynamic = "force-dynamic";

export default async function RoundToursPage() {
  const tours = await getPublicTours("round");

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
            Comprehensive Multi-Day Itineraries
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold text-white sm:text-6xl">
            Signature Round Tours
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Explore Sri Lanka through seamless, privately guided multi-day itineraries covering our island&apos;s UNESCO citadels, tea hills, wildlife reserves, and boutique coastal retreats.
          </p>
        </div>
        <Link
          href="/tailor-made"
          className="btn-gold inline-flex shrink-0 items-center justify-center rounded-xl px-6 py-3.5 text-sm"
        >
          Customize Your Own Route →
        </Link>
      </div>

      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour._id} tour={tour} />
        ))}
      </div>
    </div>
  );
}
