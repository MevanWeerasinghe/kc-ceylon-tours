"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Compass,
  Sparkles,
  Inbox,
  Image as ImageIcon,
  MessageSquareQuote,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/tours", label: "Round & Day Tours", icon: Compass },
  { href: "/admin/destinations", label: "Destinations", icon: Map },
  { href: "/admin/activities", label: "Activities", icon: Sparkles },
  { href: "/admin/inquiries", label: "Tailor-Made Leads", icon: Inbox },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "About & Hero Films", icon: Settings },
];

export function CmsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    apiFetch<{ user: { name: string; email: string } }>("/api/auth/me")
      .then((res) => {
        if (!active) return;
        setUser(res.user);
        setChecked(true);
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem("kc_admin_token");
        router.replace("/admin/login");
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    await apiFetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    localStorage.removeItem("kc_admin_token");
    localStorage.removeItem("kc_admin_user");
    router.push("/admin/login");
  };

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] text-sm text-neutral-400">
        Verifying KC Ceylon CMS session...
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#090909] p-4">
      <div>
        <div className="border-b border-white/10 pb-4">
          <Link href="/admin" className="block" onClick={() => setDrawerOpen(false)}>
            <img
              src="/brand/logo-horizontal.png"
              alt="KC Ceylon Tours"
              className="h-9 w-auto max-w-full object-contain"
            />
          </Link>
          <span className="mt-2.5 inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F3D97A]">
            CMS Portal
          </span>
        </div>

        <nav className="mt-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-l-2 border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3D97A]"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-[#D4AF37]" : "text-neutral-500"}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#121212] py-2.5 text-xs font-semibold text-[#F3D97A] hover:border-[#D4AF37]"
        >
          <ExternalLink className="h-3.5 w-3.5" /> View Live Site
        </Link>
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] p-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {user?.name || "Concierge Admin"}
            </p>
            <p className="truncate text-[11px] text-neutral-400">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign Out"
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#050505] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#D4AF37]/20 lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#D4AF37]/20 bg-[#0a0a0a]/95 px-4 backdrop-blur-md lg:hidden">
          <img
            src="/brand/logo-horizontal.png"
            alt="KC Ceylon Tours"
            className="h-8 w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="rounded-xl border border-[#D4AF37]/35 p-2 text-[#F3D97A]"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 lg:hidden" onClick={() => setDrawerOpen(false)}>
            <div className="h-full w-72 border-r border-[#D4AF37]/25" onClick={(e) => e.stopPropagation()}>
              {sidebarContent}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
