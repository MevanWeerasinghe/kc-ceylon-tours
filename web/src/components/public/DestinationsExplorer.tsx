"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Calendar, Sparkles, X, ArrowRight } from "lucide-react";
import type { Destination } from "@/lib/types";
import { VideoModal } from "./VideoModal";

const REGIONS = [
  "All",
  "Cultural Triangle",
  "Tea Highlands",
  "Wildlife Parks",
  "Southern Coast",
  "East & North Coast",
];

export function DestinationsExplorer({ destinations }: { destinations: Destination[] }) {
  const [region, setRegion] = useState("All");
  const [selected, setSelected] = useState<Destination | null>(null);
  const [videoItem, setVideoItem] = useState<Destination | null>(null);

  const filtered =
    region === "All" ? destinations : destinations.filter((d) => d.region === region);

  return (
    <>
      {/* Region Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        {REGIONS.map((r) => {
          const active = region === r;
          return (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "border border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3D97A]"
                  : "border border-white/15 bg-[#0e0e0e] text-neutral-300 hover:border-[#D4AF37]/40"
              }`}
            >
              {r === "All" ? `All Regions (${destinations.length})` : r}
            </button>
          );
        })}
      </div>

      {/* Bento Masonry Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((dest, idx) => (
          <article
            key={dest._id}
            className={`gold-card group relative overflow-hidden rounded-2xl ${
              idx === 0 && region === "All" ? "lg:col-span-2" : ""
            }`}
          >
            <div
              className={`relative w-full overflow-hidden bg-[#111] ${
                idx === 0 && region === "All" ? "aspect-[16/9]" : "aspect-[16/11]"
              }`}
            >
              <img
                src={dest.heroImage}
                alt={dest.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/25 to-transparent" />

              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#050505]/70 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#F3D97A] backdrop-blur-md">
                  {dest.region}
                </span>
                {dest.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setVideoItem(dest)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3 py-1 text-[11px] font-extrabold text-[#050505] hover:bg-[#F3D97A]"
                  >
                    <Play className="h-3 w-3 fill-current" /> Watch Film
                  </button>
                )}
              </div>

              <div className="absolute inset-x-5 bottom-5">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                  {dest.name}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-sm text-neutral-300">
                  {dest.shortTagline}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(dest)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F3D97A] hover:text-[#D4AF37]"
                >
                  Discover Details <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Destination Detail Drawer Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#D4AF37]/35 bg-[#0c0c0c] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={selected.heroImage}
                alt={selected.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-black/40" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white"
              >
                <X className="h-5 w-5" />
              </button>
              {selected.videoUrl && (
                <button
                  type="button"
                  onClick={() => setVideoItem(selected)}
                  className="btn-gold absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Watch Destination Film
                </button>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                {selected.region}
              </p>
              <h3 className="font-editorial mt-2 text-3xl font-semibold text-white">
                {selected.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                {selected.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/30 bg-[#141414] px-3 py-1.5 text-xs text-[#F3D97A]">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> Best Season:{" "}
                  {selected.bestTimeToVisit}
                </span>
                {selected.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#141414] px-3 py-1.5 text-xs text-neutral-200"
                  >
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" /> {h}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/tailor-made?region=${encodeURIComponent(selected.region)}`}
                  className="btn-gold flex-1 rounded-xl py-3.5 text-center text-sm"
                >
                  Include {selected.name} in My Tailor-Made Trip
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <VideoModal
        open={Boolean(videoItem?.videoUrl)}
        onClose={() => setVideoItem(null)}
        title={videoItem?.name || ""}
        subtitle={videoItem?.region}
        videoUrl={videoItem?.videoUrl || ""}
        posterUrl={videoItem?.heroImage}
      />
    </>
  );
}
