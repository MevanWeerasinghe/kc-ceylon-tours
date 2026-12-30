"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Video } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Destination } from "@/lib/types";

const REGIONS = [
  "Cultural Triangle",
  "Tea Highlands",
  "Wildlife Parks",
  "Southern Coast",
  "East & North Coast",
] as const;

export default function AdminDestinationsPage() {
  const [items, setItems] = useState<Destination[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    region: "Cultural Triangle" as (typeof REGIONS)[number],
    shortTagline: "",
    description: "",
    bestTimeToVisit: "December – April",
    heroImage: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
    videoUrl: "",
  });

  const load = () => {
    apiFetch<{ destinations: Destination[] }>("/api/destinations?includeDrafts=true")
      .then((res) => setItems(res.destinations))
      .catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const createItem = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/destinations", { method: "POST", body: JSON.stringify(form) });
    setShowAdd(false);
    setForm({
      name: "",
      region: "Cultural Triangle",
      shortTagline: "",
      description: "",
      bestTimeToVisit: "December – April",
      heroImage: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
      videoUrl: "",
    });
    load();
  };

  const removeItem = async (id: string) => {
    if (!confirm("Delete this destination?")) return;
    await apiFetch(`/api/destinations/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Sri Lanka Locations Catalog
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Destinations Manager ({items.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" /> Add Destination
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={createItem}
          className="rounded-2xl border border-[#D4AF37]/35 bg-[#0e0e0e] p-5 space-y-4"
        >
          <h2 className="font-editorial text-xl font-semibold text-white">New Destination</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Destination Name (e.g. Polonnaruwa)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <select
              value={form.region}
              onChange={(e) =>
                setForm({ ...form, region: e.target.value as (typeof REGIONS)[number] })
              }
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <input
              required
              placeholder="Hero Image URL (from Media Library)"
              value={form.heroImage}
              onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Optional Video Reel URL"
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
          <input
            required
            placeholder="Short Tagline"
            value={form.shortTagline}
            onChange={(e) => setForm({ ...form, shortTagline: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
          />
          <textarea
            required
            rows={3}
            placeholder="Editorial Description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs text-neutral-300"
            >
              Cancel
            </button>
            <button type="submit" className="btn-gold rounded-xl px-5 py-2 text-xs">
              Save Destination
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((dest) => (
          <div
            key={dest._id}
            className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e]"
          >
            <div className="relative aspect-[16/10]">
              <img src={dest.heroImage} alt={dest.name} className="h-full w-full object-cover" />
              <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold uppercase text-[#F3D97A]">
                {dest.region}
              </span>
              {dest.videoUrl && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-extrabold text-[#050505]">
                  <Video className="h-3 w-3" /> Video
                </span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-editorial text-xl font-semibold text-white">{dest.name}</h3>
                <button
                  type="button"
                  onClick={() => removeItem(dest._id)}
                  className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/15"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-neutral-400">{dest.shortTagline}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
