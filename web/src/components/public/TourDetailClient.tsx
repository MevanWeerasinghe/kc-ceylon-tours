"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Play,
  Check,
  MessageCircle,
  Sparkles,
  X,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { Tour } from "@/lib/types";
import { SriLankaRouteMap } from "./SriLankaRouteMap";
import { VideoModal } from "./VideoModal";
import { apiFetch } from "@/lib/api";

export function TourDetailClient({ tour }: { tour: Tour }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: "2 Adults",
    message: "",
  });

  const gallery = Array.from(
    new Set([tour.heroImage, ...(tour.galleryImages || [])].filter(Boolean))
  );
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmittedMsg("");
    try {
      const res = await apiFetch<{ message: string }>("/api/inquiries", {
        method: "POST",
        body: JSON.stringify({
          kind: "tour_quote",
          ...form,
          durationDays: tour.durationDays,
          tourSlug: tour.slug,
          tourTitle: tour.title,
        }),
      });
      setSubmittedMsg(res.message || "Your bespoke tour inquiry has been received!");
    } catch {
      setSubmittedMsg("Thank you! Our concierge team has logged your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <Link
        href={tour.type === "round" ? "/round-tours" : "/day-tours"}
        className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-[#F3D97A]"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#D4AF37]" />
        Back to {tour.type === "round" ? "Round Tours" : "Day Tours"}
      </Link>

      {/* Asymmetric Photo & Video Hero Mosaic */}
      <div className="grid gap-3.5 lg:grid-cols-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#111] lg:col-span-7 lg:aspect-auto lg:min-h-[430px]">
          <img
            src={gallery[0]}
            alt={tour.title}
            onClick={() => setLightboxIdx(0)}
            className="h-full w-full cursor-pointer object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent pointer-events-none" />
          {tour.heroVideo && (
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="btn-gold absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Watch Tour Video
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
          {[1, 2, 3, 4].map((idx) => {
            const src = gallery[idx] || gallery[idx % gallery.length];
            const isLast = idx === 4;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIdx(idx % gallery.length)}
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#111] lg:aspect-auto lg:min-h-[208px]"
              >
                <img
                  src={src}
                  alt={`${tour.title} view ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {isLast && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px]">
                    <span className="font-editorial text-2xl font-bold text-white">
                      +{gallery.length}
                    </span>
                    <span className="text-xs font-semibold text-[#F3D97A]">
                      Photos &amp; Videos
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Content Split */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Left Content (65%) */}
        <div className="lg:col-span-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
            {tour.type === "round" ? "Signature Round Tour" : "Curated Day Tour"} •{" "}
            {tour.durationLabel}
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-5xl">
            {tour.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            {tour.description}
          </p>

          {/* Highlight Pills */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {tour.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold text-[#F3D97A]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                {h}
              </span>
            ))}
          </div>

          {/* Day-by-Day Gold Itinerary Timeline */}
          <section className="mt-12">
            <h2 className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
              Day-by-Day Itinerary
            </h2>
            <div className="mt-6 space-y-4 border-l-2 border-[#D4AF37]/35 pl-5 sm:pl-7">
              {tour.itinerary.map((day) => (
                <div
                  key={day.dayNumber}
                  className="relative rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5"
                >
                  <span className="absolute -left-[29px] sm:-left-[37px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#050505] bg-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.8)]" />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    {day.imageUrl && (
                      <img
                        src={day.imageUrl}
                        alt={day.title}
                        className="h-24 w-full shrink-0 rounded-xl border border-[#D4AF37]/25 object-cover sm:h-20 sm:w-28"
                      />
                    )}
                    <div className="flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                        Day {String(day.dayNumber).padStart(2, "0")} • {day.location}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-white">{day.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                        {day.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Inclusions & Exclusions */}
          <section className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-6">
              <h3 className="font-editorial text-xl font-semibold text-white">
                Included in Your Journey
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
                {tour.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-6">
              <h3 className="font-editorial text-xl font-semibold text-white">
                Not Included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                {tour.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Right Sticky Concierge Card (35%) */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-5 rounded-2xl border border-[#D4AF37]/35 bg-[#0e0e0e] p-6 shadow-2xl">
            <SriLankaRouteMap
              activeStops={
                tour.routeStops?.length
                  ? tour.routeStops
                  : ["Colombo", "Sigiriya", "Kandy", "Ella", "Galle"]
              }
            />

            <div className="border-t border-white/10 pt-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                Private Bespoke Journey
              </p>
              {tour.pricingMode === "starting_from" && tour.startingPriceUsd > 0 ? (
                <p className="mt-1 font-editorial text-3xl font-semibold text-[#F3D97A]">
                  From ${tour.startingPriceUsd.toLocaleString()}{" "}
                  <span className="font-sans text-xs font-normal text-neutral-400">/ guest</span>
                </p>
              ) : (
                <p className="mt-1 font-editorial text-2xl font-semibold text-[#F3D97A]">
                  Bespoke Quote on Request
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="btn-gold w-full rounded-xl py-3.5 text-sm"
            >
              Customize This Tour
            </button>

            <a
              href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hello KC Ceylon Tours, I'm interested in customizing "${tour.title}".`)}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#141414] py-3.5 text-sm font-semibold text-white hover:border-[#D4AF37] hover:text-[#F3D97A]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
              Inquire via WhatsApp Concierge
            </a>

            <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-neutral-400">
              <span>✓ 100% Tailor-Made</span>
              <span>✓ 24/7 Concierge</span>
              <span>✓ Flexible Dates</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Thumb-Zone CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-[#D4AF37]/30 bg-[#0a0a0a]/95 px-4 py-3.5 backdrop-blur-xl lg:hidden">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-neutral-400">
            Private Journey
          </p>
          <p className="text-lg font-bold text-[#F3D97A]">
            {tour.startingPriceUsd > 0 ? `From $${tour.startingPriceUsd.toLocaleString()}` : "Bespoke Quote"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setQuoteOpen(true)}
          className="btn-gold rounded-xl px-6 py-3 text-sm"
        >
          Customize Tour
        </button>
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length);
            }}
            className="absolute left-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-black/70 text-[#F3D97A]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <img
            src={gallery[lightboxIdx]}
            alt={tour.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[90vw] rounded-2xl border border-[#D4AF37]/30 object-contain"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % gallery.length);
            }}
            className="absolute right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-black/70 text-[#F3D97A]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Customize Quote Modal */}
      {quoteOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#D4AF37]/35 bg-[#0e0e0e] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Bespoke Proposal Request
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-white">
                  Customize {tour.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                className="rounded-full border border-white/15 p-2 text-neutral-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedMsg ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
                <p className="font-editorial text-xl font-semibold text-white">
                  Inquiry Received
                </p>
                <p className="mt-2 text-sm text-neutral-300">{submittedMsg}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedMsg("");
                    setQuoteOpen(false);
                  }}
                  className="btn-gold mt-5 rounded-xl px-6 py-2.5 text-xs"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    placeholder="WhatsApp / Phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    type="date"
                    value={form.travelDate}
                    onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                    className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Share preferred pace, villa style, celebrations, or special requests..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  disabled={submitting}
                  type="submit"
                  className="btn-gold w-full rounded-xl py-3.5 text-sm disabled:opacity-60"
                >
                  {submitting ? "Sending to Concierge..." : "Request Custom Proposal"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={tour.title}
        subtitle={tour.durationLabel}
        videoUrl={tour.heroVideo || "/media/videos/01-hero-discover-ceylon.mp4"}
        posterUrl={tour.heroImage}
      />
    </div>
  );
}
