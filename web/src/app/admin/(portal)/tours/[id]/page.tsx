"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Upload, Play, Save } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { ItineraryDay, MediaAsset, Tour } from "@/lib/types";

const EMPTY_TOUR = {
  title: "",
  type: "round" as "round" | "day",
  tagline: "",
  summary: "",
  description: "",
  durationDays: 7,
  durationLabel: "7 Days / 6 Nights",
  startingPriceUsd: 2250,
  pricingMode: "starting_from" as "starting_from" | "on_request",
  heroImage: "/media/photos/02-ella-nine-arch-train.jpg",
  heroVideo: "/media/videos/01-hero-discover-ceylon.mp4",
  galleryImages: ["/media/photos/02-ella-nine-arch-train.jpg", "/media/photos/01-sigiriya-lion-rock-sunrise.jpg"],
  highlights: ["Private Luxury SUV", "Boutique Heritage Stays", "Expert Chauffeur-Guide"],
  inclusions: ["VIP Airport Transfers", "Daily Breakfast", "24/7 Concierge"],
  exclusions: ["International Flights"],
  destinationSlugs: ["sigiriya", "kandy", "ella"],
  activitySlugs: ["scenic-highland-rail", "ceylon-tea-trails"],
  routeStops: ["Colombo", "Sigiriya", "Kandy", "Ella", "Galle"],
  itinerary: [
    {
      dayNumber: 1,
      title: "Arrival & Coastal Sanctuary",
      location: "Colombo / Negombo",
      description: "VIP airport welcome and transfer to your luxury boutique sanctuary.",
      highlights: ["VIP Arrival"],
      imageUrl: "/media/photos/08-mirissa-luxury-coast.jpg",
    },
  ] as ItineraryDay[],
  featured: true,
  status: "published" as "published" | "draft",
};

export default function AdminTourEditorPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const isNew = params.id === "new";

  const [form, setForm] = useState(EMPTY_TOUR);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    apiFetch<{ assets: MediaAsset[] }>("/api/media")
      .then((res) => setMediaAssets(res.assets))
      .catch(() => {});

    if (!isNew) {
      apiFetch<{ tour: Tour }>(`/api/tours/${params.id}`)
        .then((res) => {
          const t = res.tour;
          setForm({
            title: t.title,
            type: t.type,
            tagline: t.tagline || "",
            summary: t.summary,
            description: t.description,
            durationDays: t.durationDays,
            durationLabel: t.durationLabel,
            startingPriceUsd: t.startingPriceUsd,
            pricingMode: t.pricingMode,
            heroImage: t.heroImage,
            heroVideo: t.heroVideo || "",
            galleryImages: t.galleryImages || [],
            highlights: t.highlights || [],
            inclusions: t.inclusions || [],
            exclusions: t.exclusions || [],
            destinationSlugs: t.destinationSlugs || [],
            activitySlugs: t.activitySlugs || [],
            routeStops: t.routeStops || [],
            itinerary: t.itinerary || [],
            featured: t.featured,
            status: t.status,
          });
        })
        .catch(console.error);
    }
  }, [isNew, params.id]);

  const handleUploadAsset = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      fd.append("folder", "tours");
      const res = await apiFetch<{ asset: MediaAsset }>("/api/media/upload", {
        method: "POST",
        body: fd,
      });
      setMediaAssets((prev) => [res.asset, ...prev]);
      if (res.asset.mediaType === "video") {
        setForm((f) => ({ ...f, heroVideo: res.asset.url }));
      } else {
        setForm((f) => ({
          ...f,
          heroImage: f.heroImage || res.asset.url,
          galleryImages: [...f.galleryImages, res.asset.url],
        }));
      }
      setNotice(`Uploaded ${res.asset.fileName} and attached to tour.`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const saveTour = async (statusOverride?: "published" | "draft") => {
    setSaving(true);
    setNotice("");
    const payload = { ...form, status: statusOverride || form.status };
    try {
      if (isNew) {
        const res = await apiFetch<{ tour: Tour }>("/api/tours", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        router.push(`/admin/tours/${res.tour._id}`);
      } else {
        await apiFetch(`/api/tours/${params.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        setForm(payload);
        setNotice("Saved & synced live with public website!");
      }
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const addDay = () => {
    const nextNum = form.itinerary.length + 1;
    setForm({
      ...form,
      itinerary: [
        ...form.itinerary,
        {
          dayNumber: nextNum,
          title: `Day ${nextNum} Experience`,
          location: "Sri Lanka",
          description: "Describe the private highlights and boutique stay for this day.",
          highlights: [],
          imageUrl: form.heroImage,
        },
      ],
    });
  };

  const updateDay = (idx: number, patch: Partial<ItineraryDay>) => {
    const copy = [...form.itinerary];
    copy[idx] = { ...copy[idx], ...patch };
    setForm({ ...form, itinerary: copy });
  };

  const removeDay = (idx: number) => {
    const next = form.itinerary
      .filter((_, i) => i !== idx)
      .map((d, i) => ({ ...d, dayNumber: i + 1 }));
    setForm({ ...form, itinerary: next });
  };

  const videoAssets = mediaAssets.filter((a) => a.mediaType === "video");

  return (
    <div className="space-y-6">
      {/* Studio Action Bar (Matches Design 07) */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#0d0d0d] p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/tours"
            className="rounded-xl border border-white/10 bg-[#151515] p-2.5 text-neutral-300 hover:border-[#D4AF37]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              {isNew ? "New Tour Package" : "Visual Tour & Media Editor"}
            </p>
            <h1 className="font-editorial text-2xl font-semibold text-white">
              {form.title || "Untitled Sri Lankan Journey"}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={saving}
            onClick={() => saveTour("draft")}
            className="rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-xs font-semibold text-neutral-200 hover:border-[#D4AF37]"
          >
            Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => saveTour("published")}
            className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save & Publish"}
          </button>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-4 py-3 text-xs font-semibold text-[#F3D97A]">
          {notice}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-12">
        {/* LEFT COLUMN (62%): Hero Video + Photo Gallery + Itinerary Builder */}
        <div className="space-y-6 xl:col-span-8">
          {/* Core Copy */}
          <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-white">
              Tour Title &amp; Editorial Story
            </h2>
            <input
              placeholder="Tour Title (e.g. Royal Heritage & Ceylon Highlands)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm font-semibold text-white focus:border-[#D4AF37] focus:outline-none"
            />
            <input
              placeholder="Short Editorial Summary (shown on homepage cards)"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
            <textarea
              rows={3}
              placeholder="Full Luxury Experience Description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </section>

          {/* Hero Video & Photo Gallery */}
          <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-semibold text-white">
                Hero Video &amp; Photo Gallery
              </h2>
              <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-semibold text-[#F3D97A]">
                {form.galleryImages.length} Photos • {form.heroVideo ? "1 Hero Video" : "No Video"}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-12">
              <div className="relative aspect-video overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-black md:col-span-7">
                {form.heroVideo ? (
                  <video
                    src={form.heroVideo}
                    poster={form.heroImage}
                    controls
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img src={form.heroImage} alt="Hero" className="h-full w-full object-cover" />
                )}
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#D4AF37] px-2.5 py-1 text-[10px] font-extrabold text-[#050505]">
                  <Play className="h-2.5 w-2.5 fill-current" /> HERO MEDIA
                </span>
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D4AF37]/50 bg-[#14120c] p-5 text-center hover:bg-[#1a1710] md:col-span-5">
                <Upload className="h-6 w-6 text-[#D4AF37]" />
                <span className="mt-2 text-xs font-semibold text-white">
                  {uploading ? "Uploading..." : "Upload Photos or HD Videos"}
                </span>
                <span className="mt-1 text-[11px] text-neutral-400">
                  Auto-saves to active storage provider (Local / Cloudinary / R2)
                </span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => handleUploadAsset(e.target.files)}
                />
              </label>
            </div>

            {/* Select existing hero video */}
            {videoAssets.length > 0 && (
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Select Hero Video from Media Library
                </label>
                <select
                  value={form.heroVideo}
                  onChange={(e) => setForm({ ...form, heroVideo: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-xs text-white focus:border-[#D4AF37]"
                >
                  <option value="">None (Photo Hero Only)</option>
                  {videoAssets.map((v) => (
                    <option key={v._id} value={v.url}>
                      {v.title} ({v.fileName})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Gallery Thumbnails */}
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
              {form.galleryImages.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className={`group relative aspect-[16/10] overflow-hidden rounded-lg border ${
                    url === form.heroImage ? "border-2 border-[#D4AF37]" : "border-white/15"
                  }`}
                >
                  <img
                    src={url}
                    alt=""
                    onClick={() => setForm({ ...form, heroImage: url })}
                    className="h-full w-full cursor-pointer object-cover"
                    title="Click to set as Cover Photo"
                  />
                  {url === form.heroImage && (
                    <span className="absolute bottom-1 left-1 rounded bg-[#D4AF37] px-1.5 py-0.5 text-[9px] font-extrabold text-[#050505]">
                      COVER
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        galleryImages: form.galleryImages.filter((_, i) => i !== idx),
                      })
                    }
                    className="absolute right-1 top-1 rounded bg-black/75 p-1 text-red-300 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Day-by-Day Itinerary Builder */}
          <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-semibold text-white">
                Day-by-Day Itinerary Builder ({form.itinerary.length} Days)
              </h2>
              <button
                type="button"
                onClick={addDay}
                className="inline-flex items-center gap-1 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3.5 py-2 text-xs font-semibold text-[#F3D97A]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Day Block
              </button>
            </div>

            <div className="space-y-3">
              {form.itinerary.map((day, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-[#141414] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#D4AF37]/15 px-2.5 py-1 text-[11px] font-bold text-[#F3D97A]">
                      DAY {String(day.dayNumber).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeDay(idx)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      placeholder="Day Title"
                      value={day.title}
                      onChange={(e) => updateDay(idx, { title: e.target.value })}
                      className="rounded-lg border border-white/15 bg-[#0e0e0e] px-3 py-2 text-xs text-white"
                    />
                    <input
                      placeholder="Location (e.g. Sigiriya)"
                      value={day.location}
                      onChange={(e) => updateDay(idx, { location: e.target.value })}
                      className="rounded-lg border border-white/15 bg-[#0e0e0e] px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Day experience narrative..."
                    value={day.description}
                    onChange={(e) => updateDay(idx, { description: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-[#0e0e0e] px-3 py-2 text-xs text-white"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (38%): Package Settings + Live Mobile Preview */}
        <div className="space-y-6 xl:col-span-4">
          <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-white">
              Package Settings
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10.5px] font-bold uppercase text-neutral-400">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value as "round" | "day" })}
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2.5 text-xs text-white"
                >
                  <option value="round">Round Tour</option>
                  <option value="day">Day Tour</option>
                </select>
              </div>
              <div>
                <label className="text-[10.5px] font-bold uppercase text-neutral-400">Days</label>
                <input
                  type="number"
                  min={1}
                  value={form.durationDays}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      durationDays: Number(e.target.value) || 1,
                      durationLabel:
                        Number(e.target.value) === 1
                          ? "Full Day"
                          : `${e.target.value} Days / ${Math.max(1, Number(e.target.value) - 1)} Nights`,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10.5px] font-bold uppercase text-neutral-400">
                  Starting Rate (USD)
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.startingPriceUsd}
                  onChange={(e) => setForm({ ...form, startingPriceUsd: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 bg-[#151515] px-3 py-2.5 text-xs font-bold text-[#F3D97A]"
                />
              </div>
              <div>
                <label className="text-[10.5px] font-bold uppercase text-neutral-400">
                  Pricing Display
                </label>
                <select
                  value={form.pricingMode}
                  onChange={(e) =>
                    setForm({ ...form, pricingMode: e.target.value as "starting_from" | "on_request" })
                  }
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2.5 text-xs text-white"
                >
                  <option value="starting_from">From $ Price</option>
                  <option value="on_request">Quote on Request</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10.5px] font-bold uppercase text-neutral-400">
                Route Stops (comma-separated for Sri Lanka Map)
              </label>
              <input
                value={form.routeStops.join(", ")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    routeStops: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2.5 text-xs text-white"
              />
            </div>
          </section>

          {/* Live Mobile Card Preview (Matches Design 07!) */}
          <section className="rounded-2xl border border-[#D4AF37]/25 bg-[#0e0e0e] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-white">
                Live Mobile Preview
              </h3>
              <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#F3D97A]">
                AUTO-SYNCED
              </span>
            </div>

            <div className="mx-auto max-w-[300px] overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#050505] shadow-2xl">
              <div className="relative aspect-[16/10] w-full">
                <img src={form.heroImage} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full border border-[#D4AF37]/50 bg-[#050505]/75 px-2.5 py-0.5 text-[10px] font-bold text-[#F3D97A]">
                  {form.durationDays} DAYS
                </span>
                {form.heroVideo && (
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-extrabold text-[#050505]">
                    ▶ Video
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                  {form.type === "round" ? "Signature Round Tour" : "Curated Day Tour"}
                </p>
                <p className="font-editorial mt-1 text-lg font-semibold text-white">
                  {form.title || "Your Tour Title"}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-neutral-400">
                  {form.summary || "Your luxury tour summary appears here in real time."}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#F3D97A]">
                    {form.pricingMode === "starting_from"
                      ? `From $${form.startingPriceUsd.toLocaleString()}`
                      : "On Request"}
                  </span>
                  <span className="btn-gold rounded-lg px-3.5 py-1.5 text-[11px]">
                    View Itinerary
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
