"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Activity } from "@/lib/types";

const CATEGORIES = [
  "Wildlife",
  "Highlands",
  "Heritage",
  "Ocean & Wellness",
  "Culinary & Crafts",
  "Adventure",
] as const;

export default function AdminActivitiesPage() {
  const [items, setItems] = useState<Activity[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Wildlife" as (typeof CATEGORIES)[number],
    location: "",
    duration: "Half Day",
    summary: "",
    description: "",
    heroImage: "/media/photos/06-minneriya-elephants-sunset.jpg",
  });

  const load = () => {
    apiFetch<{ activities: Activity[] }>("/api/activities?includeDrafts=true")
      .then((res) => setItems(res.activities))
      .catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const createItem = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/activities", { method: "POST", body: JSON.stringify(form) });
    setShowAdd(false);
    load();
  };

  const removeItem = async (id: string) => {
    if (!confirm("Delete this activity?")) return;
    await apiFetch(`/api/activities/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Curated Experiences
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Activities Manager ({items.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" /> Add Activity
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={createItem}
          className="rounded-2xl border border-[#D4AF37]/35 bg-[#0e0e0e] p-5 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Activity Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as (typeof CATEGORIES)[number] })
              }
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              required
              placeholder="Location (e.g. Ella)"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Hero Image URL"
              value={form.heroImage}
              onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
          <input
            required
            placeholder="Short Summary"
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
          />
          <textarea
            required
            rows={2}
            placeholder="Detailed Description"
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
              Save Activity
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((act) => (
          <div
            key={act._id}
            className="flex items-start gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-4"
          >
            <img
              src={act.heroImage}
              alt={act.title}
              className="h-20 w-24 shrink-0 rounded-xl border border-[#D4AF37]/25 object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                  {act.category}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(act._id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <h3 className="mt-0.5 text-sm font-semibold text-white">{act.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-neutral-400">{act.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
