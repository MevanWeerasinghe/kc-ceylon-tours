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

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background page scroll & close on Escape while mobile drawer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
          open
            ? "bg-[#050505] border-b border-[#D4AF37]/25"
            : scrolled
              ? "bg-[#050505]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-2xl"
              : "bg-gradient-to-b from-[#050505]/95 via-[#050505]/60 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link href="/" className="flex shrink-0 items-center group" onClick={() => setOpen(false)}>
            <img
              src="/brand/logo-horizontal.png"
              alt="KC Ceylon Tours"
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex shrink-0 items-center gap-5 2xl:gap-7">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap text-[13px] font-medium tracking-wide transition-colors ${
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
          <div className="hidden md:flex shrink-0 items-center gap-2.5">
            <Link
              href="/admin"
              title="Content Management Portal"
              className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-neutral-300 hover:border-[#D4AF37]/40 hover:text-[#F3D97A] transition-colors"
            >
              <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
              CMS
            </Link>
            <Link
              href="/tailor-made"
              className="btn-gold whitespace-nowrap rounded-lg px-4 py-2.5 text-xs sm:text-[13px] tracking-wide"
            >
              Plan Your Journey
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0e0e0e] text-white"
          >
            {open ? <X className="h-5 w-5 text-[#D4AF37]" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Solid Full-Viewport Mobile Drawer (sibling of header so backdrop-filter never clips fixed positioning) */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 bottom-0 top-20 z-[65] xl:hidden overflow-y-auto bg-[#050505] border-t border-[#D4AF37]/20"
        >
          <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-between px-5 pb-10 pt-5">
            <nav className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                      active
                        ? "bg-[#D4AF37]/15 text-[#F3D97A] border border-[#D4AF37]/40"
                        : "text-neutral-200 hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5">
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
                className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#0e0e0e] py-3.5 text-sm font-medium text-[#F3D97A]"
              >
                <Lock className="h-4 w-4" />
                Content Management Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
