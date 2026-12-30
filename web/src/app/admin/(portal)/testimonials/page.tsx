"use client";

import { useEffect, useState } from "react";
import { Plus, Star, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Testimonial } from "@/lib/types";

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    guestName: "",
    origin: "",
    tripTitle: "",
    rating: 5,
    quote: "",
    avatarUrl: "/media/photos/04-galle-fort-twilight.jpg",
    videoUrl: "",
  });

  const load = () => {
    apiFetch<{ testimonials: Testimonial[] }>("/api/testimonials?includeDrafts=true")
      .then((res) => setItems(res.testimonials))
      .catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const createItem = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/testimonials", { method: "POST", body: JSON.stringify(form) });
    setShowAdd(false);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this guest testimonial?")) return;
    await apiFetch(`/api/testimonials/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Social Proof &amp; Guest Films
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Testimonials ({items.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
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
              placeholder="Guest Name"
              value={form.guestName}
              onChange={(e) => setForm({ ...form, guestName: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Origin (e.g. London, UK)"
              value={form.origin}
              onChange={(e) => setForm({ ...form, origin: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Journey Title"
              value={form.tripTitle}
              onChange={(e) => setForm({ ...form, tripTitle: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Optional Video Story URL"
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="Guest Quote..."
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
          />
          <button type="submit" className="btn-gold rounded-xl px-5 py-2.5 text-xs">
            Publish Testimonial
          </button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((t) => (
          <div key={t._id} className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-[#D4AF37]">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <button
                type="button"
                onClick={() => remove(t._id)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <p className="font-editorial mt-3 text-base italic text-neutral-100">
              &ldquo;{t.quote}&rdquo;
            </p>
            <p className="mt-4 text-xs font-semibold text-white">
              {t.guestName} <span className="font-normal text-neutral-400">• {t.origin}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
