import Link from "next/link";
import { ArrowRight, Play, Clock } from "lucide-react";
import type { Tour } from "@/lib/types";

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="gold-card group flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111]">
        <img
          src={tour.heroImage}
          alt={tour.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-[#050505]/30" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#050505]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F3D97A] backdrop-blur-md">
            <Clock className="h-3 w-3 text-[#D4AF37]" />
            {tour.durationDays === 1 ? "1 DAY" : `${tour.durationDays} DAYS`}
          </span>
          {tour.heroVideo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-1 text-[10.5px] font-extrabold text-[#050505]">
              <Play className="h-2.5 w-2.5 fill-current" />
              Film
            </span>
          )}
        </div>

        {tour.pricingMode === "starting_from" && tour.startingPriceUsd > 0 && (
          <div className="absolute bottom-3.5 right-4 rounded-lg bg-[#050505]/80 px-2.5 py-1 text-xs font-semibold text-[#F3D97A] backdrop-blur-md border border-[#D4AF37]/30">
            From ${tour.startingPriceUsd.toLocaleString()}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
            {tour.type === "round" ? "Signature Round Tour" : "Curated Day Tour"}
          </p>
          <h3 className="font-editorial mt-2 text-2xl font-semibold text-white group-hover:text-[#F3D97A] transition-colors">
            {tour.title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-neutral-400">
            {tour.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-[#D4AF37]">
          <span>View Itinerary</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
