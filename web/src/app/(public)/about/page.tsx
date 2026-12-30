import Link from "next/link";
import { Star, ShieldCheck, Compass, Sparkles } from "lucide-react";
import { getPublicSiteContent, getPublicTestimonials } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [site, testimonials] = await Promise.all([
    getPublicSiteContent(),
    getPublicTestimonials(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      {/* Editorial Hero */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
            About KC Ceylon Tours
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-white sm:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-neutral-300">
            {site.aboutIntro}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            Rooted in authentic Sri Lankan warmth and refined hospitality, we partner directly with heritage tea bungalows, private coastal villas, wildlife conservationists, and accredited chauffeur-guides so every mile feels effortless, intimate, and unforgettable.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tailor-made" className="btn-gold rounded-xl px-7 py-3.5 text-sm">
              Start Planning With Us →
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-[#D4AF37]/40 px-6 py-3.5 text-sm font-semibold text-[#F3D97A]"
            >
              Contact Concierge
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <img
            src="/media/photos/01-sigiriya-lion-rock-sunrise.jpg"
            alt="Sigiriya"
            className="aspect-[4/5] w-full rounded-2xl border border-[#D4AF37]/25 object-cover"
          />
          <img
            src="/media/photos/07-nuwara-eliya-tea-estate.jpg"
            alt="Ceylon Tea Estate"
            className="mt-8 aspect-[4/5] w-full rounded-2xl border border-[#D4AF37]/25 object-cover"
          />
        </div>
      </div>

      {/* Vision, Mission, Strengths (exact Plan.jpeg pillars) */}
      <section id="pillars" className="mt-24">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
          Our Guiding Philosophy
        </p>
        <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
          Vision, Mission &amp; Core Strengths
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Compass,
              eyebrow: "Our Vision",
              title: site.visionTitle,
              text: site.visionText,
            },
            {
              icon: Sparkles,
              eyebrow: "Our Mission",
              title: site.missionTitle,
              text: site.missionText,
            },
            {
              icon: ShieldCheck,
              eyebrow: "Our Strengths",
              title: site.strengthsTitle,
              text: site.strengthsText,
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.eyebrow}
                className="rounded-2xl border border-[#D4AF37]/25 border-t-2 border-t-[#D4AF37] bg-[#0e0e0e] p-7"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#F3D97A]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  {p.eyebrow}
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{p.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guest Testimonials */}
      <section id="testimonials" className="mt-24">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
          Guest Voices
        </p>
        <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
          Unforgettable Journeys Shared by Our Guests
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t._id}
              className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#13110c] to-[#0a0a0a] p-6"
            >
              <div>
                <div className="flex gap-1 text-[#D4AF37]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="font-editorial mt-4 text-base italic leading-relaxed text-neutral-100">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <img
                  src={t.avatarUrl}
                  alt={t.guestName}
                  className="h-10 w-10 rounded-full border border-[#D4AF37] object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{t.guestName}</p>
                  <p className="text-xs text-neutral-400">{t.origin}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
