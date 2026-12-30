"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Play,
  ArrowRight,
  Compass,
  ShieldCheck,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { Activity, Destination, SiteContent, Testimonial, Tour } from "@/lib/types";
import { TourCard } from "./TourCard";
import { VideoModal } from "./VideoModal";

interface HomeInteractiveProps {
  site: SiteContent;
  roundTours: Tour[];
  dayTours: Tour[];
  destinations: Destination[];
  activities: Activity[];
  testimonials: Testimonial[];
}

export function HomeInteractive({
  site,
  roundTours,
  dayTours,
  destinations,
  activities,
  testimonials,
}: HomeInteractiveProps) {
  const router = useRouter();
  const [muted, setMuted] = useState(true);
  const [theme, setTheme] = useState("all");
  const [duration, setDuration] = useState("round");
  const [style, setStyle] = useState("luxury");
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    subtitle?: string;
    videoUrl: string;
    posterUrl?: string;
  } | null>(null);

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (duration === "day") {
      router.push("/day-tours");
    } else if (style === "bespoke") {
      router.push(`/tailor-made?theme=${encodeURIComponent(theme)}`);
    } else {
      router.push("/round-tours");
    }
  };

  const featuredDestinations = destinations.slice(0, 6);
  const featuredRound = roundTours.slice(0, 3);

  return (
    <div className="bg-[#050505] text-white">
      {/* 1. FULL-BLEED CINEMATIC VIDEO HERO (Desktop 16:9 + Mobile 9:16) */}
      <section className="relative min-h-[92vh] w-full overflow-hidden flex items-end pb-12 pt-28 sm:items-center sm:pb-24">
        {/* Desktop 16:9 Background Video */}
        <video
          autoPlay
          loop
          muted={muted}
          playsInline
          poster={site.heroPosterImage}
          className="hidden sm:block absolute inset-0 h-full w-full object-cover scale-[1.01]"
        >
          <source src={site.heroDesktopVideo} type="video/mp4" />
        </video>

        {/* Mobile 9:16 Vertical Background Video */}
        <video
          autoPlay
          loop
          muted={muted}
          playsInline
          poster={site.heroPosterImage}
          className="block sm:hidden absolute inset-0 h-full w-full object-cover"
        >
          <source src={site.heroMobileVideo} type="video/mp4" />
        </video>

        {/* Luxury Editorial Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/60 to-[#050505]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/55" />

        {/* Audio Mute Toggle */}
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label="Toggle video sound"
          className="absolute right-5 top-24 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#050505]/65 text-[#F3D97A] backdrop-blur-md hover:border-[#D4AF37]"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
              <span className="h-px w-8 bg-[#D4AF37]" />
              {site.heroEyebrow}
            </div>

            <h1 className="font-editorial text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {site.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {site.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/round-tours"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm tracking-wide"
              >
                Explore Signature Tours
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() =>
                  setActiveVideo({
                    title: "Discover the Soul of Sri Lanka",
                    subtitle: "KC Ceylon Tours Official Destination Film",
                    videoUrl: site.heroDesktopVideo,
                    posterUrl: site.heroPosterImage,
                  })
                }
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/45 bg-[#050505]/65 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37] text-[#050505]">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                Watch Ceylon Film
              </button>
            </div>

            {/* Subtle Trust Strip */}
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-xs font-medium text-neutral-300/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" /> Private Chauffeur-Guides
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" /> Curated Boutique Villas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-[#D4AF37]" /> 100% Tailor-Made Itineraries
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FLOATING EXPERIENCE FINDER BAR */}
      <section className="relative z-20 mx-auto -mt-8 max-w-6xl px-4 sm:-mt-12 sm:px-6 lg:px-8">
        <form
          onSubmit={handleFinderSubmit}
          className="glass-panel grid gap-4 rounded-2xl p-4 shadow-2xl sm:grid-cols-2 lg:grid-cols-4 lg:items-center lg:p-5"
        >
          <div className="px-2">
            <label className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Experience / Theme
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm font-medium text-white focus:outline-none"
            >
              <option value="all" className="bg-[#0e0e0e]">All Luxury Experiences</option>
              <option value="Wildlife & Leopard Tracking" className="bg-[#0e0e0e]">Wildlife &amp; Leopard Safaris</option>
              <option value="Tea Highlands & Scenic Rail" className="bg-[#0e0e0e]">Tea Highlands &amp; Scenic Rail</option>
              <option value="Ancient Kingdoms & Elephants" className="bg-[#0e0e0e]">UNESCO Heritage &amp; Culture</option>
              <option value="Secluded Boutique Beaches" className="bg-[#0e0e0e]">Secluded Coast &amp; Ayurveda</option>
            </select>
          </div>

          <div className="border-t border-white/10 px-2 pt-3 sm:border-l sm:border-t-0 sm:pt-0 lg:pl-5">
            <label className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm font-medium text-white focus:outline-none"
            >
              <option value="round" className="bg-[#0e0e0e]">Multi-Day Round Tours (6–14 Days)</option>
              <option value="day" className="bg-[#0e0e0e]">Single-Day Escapes (1 Day)</option>
            </select>
          </div>

          <div className="border-t border-white/10 px-2 pt-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <label className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Travel Style
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm font-medium text-white focus:outline-none"
            >
              <option value="luxury" className="bg-[#0e0e0e]">Signature Curated Collection</option>
              <option value="bespoke" className="bg-[#0e0e0e]">100% Tailor-Made Builder</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn-gold h-12 w-full rounded-xl px-6 text-sm tracking-wide"
          >
            Find Journey
          </button>
        </form>
      </section>

      {/* 3. SIGNATURE ROUND TOURS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Curated Itineraries • Round Tours
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-5xl">
              Signature Round Tours
            </h2>
          </div>
          <Link
            href="/round-tours"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3D97A] hover:text-[#D4AF37]"
          >
            Explore All Round Tours <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredRound.map((tour) => (
            <TourCard key={tour._id} tour={tour} />
          ))}
        </div>

        {dayTours.length > 0 && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#0e0e0e] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Short on Time?
              </p>
              <h3 className="font-editorial mt-1 text-2xl font-semibold text-white">
                Discover the Essence of Sri Lanka in a Single Day
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                Private chauffeur-guided Day Tours to Sigiriya, Minneriya, Sacred Kandy &amp; Galle Fort.
              </p>
            </div>
            <Link
              href="/day-tours"
              className="shrink-0 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-5 py-3 text-sm font-semibold text-[#F3D97A] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              View Day Tours →
            </Link>
          </div>
        )}
      </section>

      {/* 4. ICONIC DESTINATIONS BENTO GRID */}
      <section className="border-y border-[#D4AF37]/15 bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                Iconic Locations Across Sri Lanka
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-5xl">
                Iconic Destinations of Ceylon
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3D97A] hover:text-[#D4AF37]"
            >
              Explore All Destinations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[235px]">
            {featuredDestinations.map((dest, idx) => {
              const spanClass =
                idx === 0
                  ? "lg:col-span-2 lg:row-span-2 min-h-[340px]"
                  : idx === 4
                    ? "lg:col-span-2 min-h-[235px]"
                    : "min-h-[235px]";
              return (
                <div
                  key={dest._id}
                  className={`group relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#111] ${spanClass}`}
                >
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/25 to-[#050505]/20" />

                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#D4AF37]/40 bg-[#050505]/70 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#F3D97A] backdrop-blur-md">
                      {dest.region}
                    </span>
                    {dest.videoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo({
                            title: dest.name,
                            subtitle: dest.region,
                            videoUrl: dest.videoUrl!,
                            posterUrl: dest.heroImage,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3 py-1 text-[11px] font-extrabold text-[#050505] hover:bg-[#F3D97A]"
                      >
                        <Play className="h-3 w-3 fill-current" /> Watch Film
                      </button>
                    )}
                  </div>

                  <Link href="/destinations" className="absolute inset-x-5 bottom-5 block">
                    <h3
                      className={`font-editorial font-semibold text-white ${
                        idx === 0 ? "text-3xl sm:text-4xl" : "text-2xl"
                      }`}
                    >
                      {dest.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-neutral-300">
                      {dest.shortTagline}
                    </p>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CEYLON IN MOTION — INTERACTIVE HD VIDEO REELS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Ceylon in Motion • Visual Stories
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-5xl">
              Experience Sri Lanka in Film
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-400">
            Preview golden sunrises over ancient citadels, wild elephant gatherings, and tranquil southern coastal villas in HD.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.featuredFilms.map((film) => (
            <button
              key={film.title}
              type="button"
              onClick={() =>
                setActiveVideo({
                  title: film.title,
                  subtitle: film.location,
                  videoUrl: film.videoUrl,
                  posterUrl: film.posterUrl,
                })
              }
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0e0e0e] text-left transition-all hover:border-[#D4AF37]"
            >
              <video
                src={film.videoUrl}
                poster={film.posterUrl}
                muted
                loop
                playsInline
                onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/25 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#050505]/70 text-[#F3D97A] shadow-xl backdrop-blur-md transition-transform group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#050505]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </div>

              <div className="absolute inset-x-5 bottom-4">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                  {film.duration} • {film.location}
                </span>
                <h3 className="font-editorial mt-1 text-xl font-semibold text-white">
                  {film.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. CURATED SRI LANKAN ACTIVITIES */}
      <section className="border-t border-[#D4AF37]/15 bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                Curated Experiences
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Signature Sri Lankan Activities
              </h2>
            </div>
            <Link
              href="/activities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3D97A] hover:text-[#D4AF37]"
            >
              Explore All Activities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activities.slice(0, 4).map((act) => (
              <Link
                key={act._id}
                href="/activities"
                className="gold-card group flex items-center gap-4 rounded-2xl p-3.5"
              >
                <img
                  src={act.heroImage}
                  alt={act.title}
                  className="h-20 w-20 shrink-0 rounded-xl border border-[#D4AF37]/25 object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                    {act.category}
                  </p>
                  <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-white group-hover:text-[#F3D97A]">
                    {act.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-400">{act.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ABOUT US (VISION, MISSION, STRENGTHS) + VERIFIED TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Brand Heritage &amp; Philosophy
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
              About KC Ceylon Tours
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">{site.aboutIntro}</p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Our Vision", title: site.visionTitle, text: site.visionText },
                { label: "Our Mission", title: site.missionTitle, text: site.missionText },
                { label: "Our Strengths", title: site.strengthsTitle, text: site.strengthsText },
              ].map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-2xl border border-[#D4AF37]/20 border-t-2 border-t-[#D4AF37] bg-[#0e0e0e] p-5"
                >
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                    {pillar.label}
                  </p>
                  <h3 className="font-editorial mt-2 text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                Verified Guest Voices
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-white">
                Guest Testimonials
              </h2>
            </div>

            {testimonials[0] && (
              <div className="mt-6 flex-1 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#14110b] to-[#0a0a0a] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1 text-[#D4AF37]">
                      {Array.from({ length: testimonials[0].rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    {testimonials[0].videoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo({
                            title: `${testimonials[0].guestName} — Guest Story`,
                            subtitle: testimonials[0].tripTitle,
                            videoUrl: testimonials[0].videoUrl!,
                            posterUrl: testimonials[0].avatarUrl,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-semibold text-[#F3D97A]"
                      >
                        <Play className="h-3 w-3 fill-current" /> Watch Guest Story
                      </button>
                    )}
                  </div>
                  <p className="font-editorial mt-5 text-lg italic leading-relaxed text-neutral-100">
                    &ldquo;{testimonials[0].quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonials[0].avatarUrl}
                      alt={testimonials[0].guestName}
                      className="h-10 w-10 rounded-full border border-[#D4AF37] object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{testimonials[0].guestName}</p>
                      <p className="text-xs text-neutral-400">{testimonials[0].origin}</p>
                    </div>
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D4AF37]">
                    Verified Guest
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8. BESPOKE TAILOR-MADE CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#0e0e0e] px-6 py-14 text-center sm:px-14">
          <img
            src="/media/photos/08-mirissa-luxury-coast.jpg"
            alt="Sri Lanka Luxury Coast"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/80" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
              Tailor-Made Tours • Personal Concierge
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-white sm:text-5xl">
              Craft Your Bespoke Sri Lankan Escape
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Choose your favorite wildlife parks, misty tea bungalows, and oceanfront villas in our 4-step journey builder — receive a personal proposal within 24 hours.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/tailor-made" className="btn-gold rounded-xl px-8 py-4 text-sm">
                Launch Tailor-Made Builder →
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-[#D4AF37]/45 bg-[#050505]/70 px-7 py-4 text-sm font-semibold text-white hover:border-[#D4AF37]"
              >
                Speak With a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VideoModal
        open={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || ""}
        subtitle={activeVideo?.subtitle}
        videoUrl={activeVideo?.videoUrl || ""}
        posterUrl={activeVideo?.posterUrl}
      />
    </div>
  );
}
