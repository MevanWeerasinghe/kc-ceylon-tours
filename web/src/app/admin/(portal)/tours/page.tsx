"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Edit3, Eye } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Tour } from "@/lib/types";

export default function AdminToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [filter, setFilter] = useState<"all" | "round" | "day" | "draft">("all");

  const load = () => {
    apiFetch<{ tours: Tour[] }>("/api/tours?includeDrafts=true")
      .then((res) => setTours(res.tours))
      .catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (tour: Tour) => {
    const nextStatus = tour.status === "published" ? "draft" : "published";
    await apiFetch(`/api/tours/${tour._id}`, {
      method: "PUT",
      body: JSON.stringify({ status: nextStatus }),
    });
    load();
  };

  const removeTour = async (id: string) => {
    if (!confirm("Delete this tour package permanently?")) return;
    await apiFetch(`/api/tours/${id}`, { method: "DELETE" });
    load();
  };

  const visible = tours.filter((t) => {
    if (filter === "round") return t.type === "round";
    if (filter === "day") return t.type === "day";
    if (filter === "draft") return t.status === "draft";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Round Tours &amp; Day Tours
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Tours &amp; Packages Manager
          </h1>
        </div>
        <Link
          href="/admin/tours/new"
          className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" /> Create New Tour
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", `All (${tours.length})`],
            ["round", `Round Tours (${tours.filter((t) => t.type === "round").length})`],
            ["day", `Day Tours (${tours.filter((t) => t.type === "day").length})`],
            ["draft", `Drafts (${tours.filter((t) => t.status === "draft").length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
              filter === k
                ? "border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3D97A]"
                : "border border-white/10 bg-[#0e0e0e] text-neutral-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {visible.map((tour) => (
          <div
            key={tour._id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              <img
                src={tour.heroImage}
                alt={tour.title}
                className="h-16 w-24 shrink-0 rounded-xl border border-[#D4AF37]/25 object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#F3D97A]">
                    {tour.type === "round" ? "Round Tour" : "Day Tour"}
                  </span>
                  <span className="text-xs text-neutral-400">{tour.durationLabel}</span>
                </div>
                <h2 className="mt-1 text-base font-semibold text-white">{tour.title}</h2>
                <p className="text-xs text-neutral-400">
                  {tour.galleryImages.length} Photos {tour.heroVideo ? "• Hero Video Ready" : ""} •{" "}
                  {tour.itinerary.length} Itinerary Days
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleStatus(tour)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  tour.status === "published"
                    ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                    : "border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F3D97A]"
                }`}
              >
                {tour.status === "published" ? "Published" : "Draft"}
              </button>
              <Link
                href={`/tours/${tour.slug}`}
                target="_blank"
                className="rounded-xl border border-white/10 bg-[#151515] p-2 text-neutral-300 hover:border-[#D4AF37]"
                title="Preview Live"
              >
                <Eye className="h-4 w-4" />
              </Link>
              <Link
                href={`/admin/tours/${tour._id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3.5 py-2 text-xs font-semibold text-[#F3D97A]"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </Link>
              <button
                type="button"
                onClick={() => removeTour(tour._id)}
                className="rounded-xl border border-red-500/25 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
