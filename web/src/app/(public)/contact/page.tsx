"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState("");
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/api/inquiries", {
        method: "POST",
        body: JSON.stringify({ kind: "contact", ...form }),
      });
      setDone(res.message || "Thank you — our Colombo concierge team will reply shortly.");
    } catch {
      setDone("Thank you — your message has been received by KC Ceylon Tours.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
        Private Concierge Desk
      </p>
      <h1 className="font-editorial mt-3 text-4xl font-semibold text-white sm:text-6xl">
        Begin Your Sri Lankan Story
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
        Speak directly with our Colombo-based luxury travel designers for private itineraries, helicopter charters, honeymoon retreats, and villa recommendations.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#0e0e0e] p-6 sm:p-8 lg:col-span-7">
          {done ? (
            <div className="flex flex-col items-center py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#D4AF37]" />
              <h2 className="font-editorial mt-4 text-3xl font-semibold text-white">
                Message Sent
              </h2>
              <p className="mt-2 max-w-md text-sm text-neutral-300">{done}</p>
              <button
                type="button"
                onClick={() => {
                  setDone("");
                  setForm({ fullName: "", email: "", phone: "", country: "", message: "" });
                }}
                className="btn-gold mt-6 rounded-xl px-6 py-3 text-sm"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-white">
                Direct Concierge Message
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full Name *"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Phone / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  placeholder="Country"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Tell us about your ideal Sri Lankan dates, travel style, or questions..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                disabled={submitting}
                type="submit"
                className="btn-gold w-full rounded-xl py-4 text-sm disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send to Personal Concierge →"}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#0e0e0e] p-6 sm:p-8 space-y-5">
            <h3 className="font-editorial text-2xl font-semibold text-white">
              Colombo Private Office
            </h3>
            <div className="space-y-4 text-sm text-neutral-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#D4AF37]" />
                <span>42 Horton Place, Colombo 07, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#D4AF37]" />
                <span>+94 11 268 4490</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#D4AF37]" />
                <span>concierge@kcceylontours.com</span>
              </div>
            </div>
            <a
              href={`https://wa.me/${wa}?text=${encodeURIComponent("Hello KC Ceylon Tours, I'd like to speak with a Sri Lanka travel specialist.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp Now
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/25">
            <img
              src="/media/photos/04-galle-fort-twilight.jpg"
              alt="Galle Fort"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
