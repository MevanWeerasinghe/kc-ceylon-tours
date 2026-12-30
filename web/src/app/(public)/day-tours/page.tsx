import Link from "next/link";
import { getPublicTours } from "@/lib/api";
import { TourCard } from "@/components/public/TourCard";

export const dynamic = "force-dynamic";

export default async function DayToursPage() {
  const tours = await getPublicTours("day");

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
            Single-Day Luxury Excursions
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold text-white sm:text-6xl">
            Curated Day Tours
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            We craft effortless private day tour packages to discover the authentic essence of Sri Lanka in a single unforgettable day — complete with luxury transport and specialist local guides.
          </p>
        </div>
        <Link
          href="/round-tours"
          className="rounded-xl border border-[#D4AF37]/45 bg-[#0e0e0e] px-6 py-3.5 text-center text-sm font-semibold text-[#F3D97A] hover:border-[#D4AF37]"
        >
          Explore Multi-Day Round Tours →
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
