import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#050505] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/brand/logo-horizontal.png"
                alt="KC Ceylon Tours"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              Premium Sri Lankan Destination Travel Company crafting elegant, authentic,
              trustworthy, and adventurous private journeys across the pearl of the Indian Ocean.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              Explore Ceylon
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link href="/destinations" className="hover:text-[#F3D97A]">Iconic Destinations</Link></li>
              <li><Link href="/round-tours" className="hover:text-[#F3D97A]">Signature Round Tours</Link></li>
              <li><Link href="/day-tours" className="hover:text-[#F3D97A]">Curated Day Tours</Link></li>
              <li><Link href="/activities" className="hover:text-[#F3D97A]">Sri Lankan Activities</Link></li>
              <li><Link href="/tailor-made" className="hover:text-[#F3D97A]">Tailor-Made Builder</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              Our Company
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link href="/about" className="hover:text-[#F3D97A]">About KC Ceylon Tours</Link></li>
              <li><Link href="/about#pillars" className="hover:text-[#F3D97A]">Vision, Mission &amp; Strengths</Link></li>
              <li><Link href="/about#testimonials" className="hover:text-[#F3D97A]">Guest Testimonials</Link></li>
              <li><Link href="/contact" className="hover:text-[#F3D97A]">Private Concierge</Link></li>
              <li>
                <Link href="/admin" className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#F3D97A]">
                  <Lock className="h-3.5 w-3.5" /> CMS Portal Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              Private Concierge
            </h4>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>42 Horton Place, Colombo 07, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>+94 11 268 4490</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>concierge@kcceylontours.com</span>
              </li>
            </ul>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567"}?text=${encodeURIComponent("Hello KC Ceylon Tours, I would like to plan a luxury Sri Lankan journey.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-xs font-semibold text-[#F3D97A] hover:bg-[#D4AF37]/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Specialist 24/7
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} KC Ceylon Tours. All rights reserved. Discover the Soul of Sri Lanka.</p>
          <p>Luxury Black &amp; Royal Gold Edition</p>
        </div>
      </div>
    </footer>
  );
}
