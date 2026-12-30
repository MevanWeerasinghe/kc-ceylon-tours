"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@kcceylontours.com");
  const [password, setPassword] = useState("KCCeylon@2026");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string; user: { name: string; email: string } }>(
        "/api/auth/login",
        {
          method: "POST",
          body: JSON.stringify({ email, password }),
        }
      );
      localStorage.setItem("kc_admin_token", res.token);
      localStorage.setItem("kc_admin_user", JSON.stringify(res.user));
      router.push("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in. Make sure the Express API is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#050505] px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_20%,rgba(212,175,55,0.14),transparent_70%)]" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-[#0d0d0d] p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <img
            src="/brand/logo-horizontal.png"
            alt="KC Ceylon Tours"
            className="h-12 sm:h-14 w-auto object-contain"
          />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F3D97A]">
            <Lock className="h-3 w-3" /> Content Management Portal
          </span>
          <h1 className="font-editorial mt-4 text-3xl font-semibold text-white">
            Concierge Studio Sign In
          </h1>
          <p className="mt-1.5 text-xs text-neutral-400">
            Manage Sri Lanka tours, destinations, HD films &amp; guest inquiries.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <button
            disabled={loading}
            type="submit"
            className="btn-gold w-full rounded-xl py-3.5 text-sm disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Enter CMS Portal →"}
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#121212] p-3.5 text-center text-[11px] text-neutral-400">
          Default dev credentials prefilled (<code className="text-[#F3D97A]">admin@kcceylontours.com</code>) — update in <code className="text-neutral-200">api/.env</code> before deploying.
        </div>

        <Link
          href="/"
          className="mt-5 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-[#F3D97A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
        </Link>
      </div>
    </div>
  );
}
