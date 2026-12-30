"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Lock } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/round-tours", label: "Round Tours" },
  { href: "/day-tours", label: "Day Tours" },
  { href: "/activities", label: "Activities" },
  { href: "/tailor-made", label: "Tailor-Made" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/92 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-2xl"
          : "bg-gradient-to-b from-[#050505]/90 via-[#050505]/55 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <img
            src="/brand/logo.jpeg"
            alt="KC Ceylon Tours"
            className="h-12 w-auto object-contain mix-blend-lighten transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13.5px] font-medium tracking-wide transition-colors ${
                  active ? "text-[#D4AF37]" : "text-neutral-200 hover:text-[#F3D97A]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#D4AF37]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/admin"
            title="Content Management Portal"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-neutral-300 hover:border-[#D4AF37]/40 hover:text-[#F3D97A] transition-colors"
          >
            <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
            CMS
          </Link>
          <Link
            href="/tailor-made"
            className="btn-gold rounded-lg px-5 py-2.5 text-xs sm:text-sm tracking-wide"
          >
            Plan Your Journey
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0e0e0e]/80 text-white"
        >
          {open ? <X className="h-5 w-5 text-[#D4AF37]" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="xl:hidden border-t border-[#D4AF37]/20 bg-[#050505]/98 backdrop-blur-2xl px-5 pb-6 pt-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#D4AF37]/15 text-[#F3D97A] border border-[#D4AF37]/40"
                      : "text-neutral-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 pt-4 border-t border-white/10">
            <Link
              href="/tailor-made"
              onClick={() => setOpen(false)}
              className="btn-gold w-full rounded-xl py-3.5 text-center text-sm"
            >
              Plan Your Bespoke Journey
            </Link>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#0e0e0e] py-3 text-sm text-[#F3D97A]"
            >
              <Lock className="h-4 w-4" />
              Content Management Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
