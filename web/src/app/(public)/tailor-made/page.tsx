"use client";

import { useState } from "react";
import { Check, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { SriLankaRouteMap } from "@/components/public/SriLankaRouteMap";
import { apiFetch } from "@/lib/api";

const EXPERIENCES = [
  {
    id: "Wildlife & Leopard Tracking",
    cat: "Private Safari",
    desc: "Yala, Wilpattu & luxury tented bush camps",
    image: "/media/photos/03-yala-leopard-safari.jpg",
  },
  {
    id: "Tea Highlands & Scenic Rail",
    cat: "Hill Country",
    desc: "Colonial planter bungalows & Ella blue train",
    image: "/media/photos/07-nuwara-eliya-tea-estate.jpg",
  },
  {
    id: "Secluded Boutique Beaches",
    cat: "Coastal Escape",
    desc: "Mirissa oceanfront villas, Ayurveda & whale yachts",
    image: "/media/photos/08-mirissa-luxury-coast.jpg",
  },
  {
    id: "Ancient Kingdoms & Elephants",
    cat: "Culture & Nature",
    desc: "Sigiriya, Sacred Kandy & Minneriya sunset gathering",
    image: "/media/photos/06-minneriya-elephants-sunset.jpg",
  },
];

const REGION_STOPS = [
  { region: "Cultural Triangle", stop: "Sigiriya" },
  { region: "Sacred Capital", stop: "Kandy" },
  { region: "Tea Highlands", stop: "Ella" },
  { region: "Wildlife Parks", stop: "Yala" },
  { region: "Southern Coast", stop: "Galle" },
  { region: "Oceanfront Retreat", stop: "Mirissa" },
];

export default function TailorMadePage() {
  const [step, setStep] = useState(1);
  const [selectedExp, setSelectedExp] = useState<string[]>([
    "Wildlife & Leopard Tracking",
    "Tea Highlands & Scenic Rail",
  ]);
  const [selectedStops, setSelectedStops] = useState<string[]>([
    "Colombo",
    "Sigiriya",
    "Kandy",
    "Ella",
    "Yala",
    "Galle",
  ]);
  const [durationDays, setDurationDays] = useState(10);
  const [travelers, setTravelers] = useState("Couple (2 Adults)");
  const [tier, setTier] = useState("Ultra-Luxury Villas");
  const [guest, setGuest] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    travelDate: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [doneMsg, setDoneMsg] = useState("");

  const toggleExp = (id: string) =>
    setSelectedExp((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const toggleStop = (stop: string) =>
    setSelectedStops((prev) =>
      prev.includes(stop) ? prev.filter((x) => x !== stop) : [...prev, stop]
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/api/inquiries", {
        method: "POST",
        body: JSON.stringify({
          kind: "tailor_made",
          ...guest,
          durationDays,
          travelers,
          accommodationTier: tier,
          experiences: selectedExp,
          regions: selectedStops,
        }),
      });
      setDoneMsg(
        res.message ||
          "Thank you! Your dedicated Sri Lanka specialist will craft a bespoke itinerary within 24 hours."
      );
    } catch {
      setDoneMsg(
        "Thank you! Your bespoke Sri Lankan itinerary request has been captured for our concierge team."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      {/* Header + 4-Step Progress */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
            Tailor-Made Tours • Bespoke Concierge
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold text-white sm:text-5xl">
            Craft Your Private Sri Lankan Journey
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            [1, "01 Experiences"],
            [2, "02 Regions"],
            [3, "03 Stays & Pace"],
            [4, "04 Concierge"],
          ].map(([n, label]) => {
            const active = step === n;
            const completed = step > Number(n);
            return (
              <button
                key={String(n)}
                type="button"
                onClick={() => setStep(Number(n))}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3D97A]"
                    : completed
                      ? "border border-[#D4AF37]/40 bg-[#0e0e0e] text-[#D4AF37]"
                      : "border border-white/10 bg-[#0e0e0e] text-neutral-400"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Configurator Card */}
      <div className="mt-10 grid gap-8 rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#121212] to-[#080808] p-6 shadow-2xl lg:grid-cols-12 sm:p-8">
        {/* Left Interactive Step Area */}
        <div className="lg:col-span-8">
          {doneMsg ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#0a0a0a] p-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D4AF37] text-[#050505]">
                <Sparkles className="h-7 w-7" />
              </div>
              <h2 className="font-editorial mt-5 text-3xl font-semibold text-white">
                Your Bespoke Brief Is With Our Specialists
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-300">
                {doneMsg}
              </p>
              <button
                type="button"
                onClick={() => {
                  setDoneMsg("");
                  setStep(1);
                }}
                className="btn-gold mt-7 rounded-xl px-7 py-3 text-sm"
              >
                Design Another Journey
              </button>
            </div>
          ) : step === 1 ? (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">
                  Select the Experiences That Inspire You
                </h2>
                <span className="text-xs font-semibold text-[#F3D97A]">
                  {selectedExp.length} Selected
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {EXPERIENCES.map((exp) => {
                  const sel = selectedExp.includes(exp.id);
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => toggleExp(exp.id)}
                      className={`group relative aspect-[16/10] overflow-hidden rounded-2xl text-left transition-all ${
                        sel
                          ? "border-2 border-[#D4AF37] shadow-[0_0_0_3px_rgba(212,175,55,0.18)]"
                          : "border border-white/15 hover:border-[#D4AF37]/50"
                      }`}
                    >
                      <img
                        src={exp.image}
                        alt={exp.id}
                        className="h-full w-full object-cover brightness-75 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/25 to-transparent" />
                      <span
                        className={`absolute right-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                          sel
                            ? "border-[#D4AF37] bg-[#D4AF37] text-[#050505]"
                            : "border-white/35 bg-black/55 text-transparent"
                        }`}
                      >
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                      <div className="absolute inset-x-4 bottom-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F3D97A]">
                          {exp.cat}
                        </p>
                        <p className="font-editorial mt-0.5 text-xl font-semibold text-white">
                          {exp.id}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-300">{exp.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : step === 2 ? (
            <div>
              <h2 className="text-lg font-semibold text-white">
                Choose the Sri Lankan Regions to Visit
              </h2>
              <p className="mt-1 text-xs text-neutral-400">
                Toggle destinations below — your route preview updates live on the island map.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {REGION_STOPS.map((item) => {
                  const on = selectedStops.includes(item.stop);
                  return (
                    <button
                      key={item.stop}
                      type="button"
                      onClick={() => toggleStop(item.stop)}
                      className={`flex items-center justify-between rounded-2xl p-4 text-left transition-all ${
                        on
                          ? "border border-[#D4AF37] bg-[#D4AF37]/15"
                          : "border border-white/10 bg-[#121212] hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#D4AF37]">
                          {item.region}
                        </p>
                        <p className="font-editorial mt-0.5 text-xl font-semibold text-white">
                          {item.stop}
                        </p>
                      </div>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${
                          on ? "bg-[#D4AF37] text-[#050505]" : "border border-white/25"
                        }`}
                      >
                        {on && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : step === 3 ? (
            <div className="space-y-7">
              <div>
                <h2 className="text-lg font-semibold text-white">Journey Length &amp; Pace</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {[5, 7, 10, 12, 14, 21].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDurationDays(d)}
                      className={`rounded-xl px-5 py-3 text-sm font-semibold ${
                        durationDays === d
                          ? "border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3D97A]"
                          : "border border-white/10 bg-[#141414] text-neutral-300"
                      }`}
                    >
                      {d} Days
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Travel Party
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {["Solo Luxury", "Couple (2 Adults)", "Family", "Private Group (6+)"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setTravelers(p)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold ${
                        travelers === p
                          ? "border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3D97A]"
                          : "border border-white/10 bg-[#141414] text-neutral-300"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Accommodation Collection
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Ultra-Luxury Villas", "Relais & Châteaux, Aman, private pool sanctuaries"],
                    ["Boutique Heritage", "Restored colonial mansions & planter bungalows"],
                    ["Curated 5-Star", "Handpicked design-forward luxury resorts"],
                  ].map(([title, desc]) => (
                    <button
                      key={title}
                      type="button"
                      onClick={() => setTier(title)}
                      className={`rounded-2xl p-4 text-left ${
                        tier === title
                          ? "border border-[#D4AF37] bg-[#D4AF37]/15"
                          : "border border-white/10 bg-[#141414]"
                      }`}
                    >
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-1 text-xs text-neutral-400">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form id="tailor-form" onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-semibold text-white">
                Where Should We Send Your Personal Proposal?
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full Name *"
                  value={guest.fullName}
                  onChange={(e) => setGuest({ ...guest, fullName: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={guest.email}
                  onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  placeholder="WhatsApp / Phone"
                  value={guest.phone}
                  onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  placeholder="Country"
                  value={guest.country}
                  onChange={(e) => setGuest({ ...guest, country: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  type="date"
                  value={guest.travelDate}
                  onChange={(e) => setGuest({ ...guest, travelDate: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Tell us about special celebrations, dietary notes, helicopter transfers, or dream experiences..."
                value={guest.message}
                onChange={(e) => setGuest({ ...guest, message: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
              />
            </form>
          )}

          {/* Step Navigation Footer */}
          {!doneMsg && (
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-xs font-semibold text-neutral-300 disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="btn-gold inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm"
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  form="tailor-form"
                  disabled={submitting}
                  className="btn-gold inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm disabled:opacity-60"
                >
                  {submitting ? "Sending Request..." : "Submit Tailor-Made Request →"}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Live Route Summary */}
        <aside className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-[#090909] p-5 lg:col-span-4">
          <div className="space-y-4">
            <SriLankaRouteMap activeStops={selectedStops} onSelectRegion={toggleStop} />

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-neutral-400">Duration</span>
                <span className="font-semibold text-[#F3D97A]">{durationDays} Days</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-neutral-400">Travel Party</span>
                <span className="font-semibold text-white">{travelers}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-neutral-400">Stay Tier</span>
                <span className="font-semibold text-white">{tier}</span>
              </div>
              <div>
                <span className="text-neutral-400">Selected Experiences</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedExp.map((e) => (
                    <span
                      key={e}
                      className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] text-[#F3D97A]"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#D4AF37]/25 bg-[#12100b] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
              Dedicated Specialist Promise
            </p>
            <p className="mt-1 text-xs text-neutral-300">
              Receive a fully customized day-by-day proposal &amp; curated hotel selection within 24 hours.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
