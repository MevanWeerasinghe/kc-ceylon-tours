"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { SiteContent } from "@/lib/types";

export default function AdminSettingsPage() {
  const [site, setSite] = useState<SiteContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    apiFetch<{ site: SiteContent }>("/api/site")
      .then((res) => setSite(res.site))
      .catch(console.error);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!site) return;
    setSaving(true);
    setNotice("");
    try {
      await apiFetch("/api/site", { method: "PUT", body: JSON.stringify(site) });
      setNotice("Site Hero, Vision/Mission/Strengths, and Concierge settings updated live!");
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  if (!site) {
    return <p className="text-sm text-neutral-400">Loading site configuration...</p>;
  }

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Brand Pages &amp; Hero Media
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            About Us &amp; Hero Films
          </h1>
        </div>
        <button
          disabled={saving}
          type="submit"
          className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-6 py-2.5 text-sm"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-4 py-3 text-xs font-semibold text-[#F3D97A]">
          {notice}
        </div>
      )}

      <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-6 space-y-4">
        <h2 className="font-editorial text-xl font-semibold text-white">Homepage Hero Film &amp; Headline</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-[11px] font-bold uppercase text-neutral-400">Hero Eyebrow</label>
            <input
              value={site.heroEyebrow}
              onChange={(e) => setSite({ ...site, heroEyebrow: e.target.value })}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold uppercase text-neutral-400">Hero Headline</label>
            <input
              value={site.heroHeadline}
              onChange={(e) => setSite({ ...site, heroHeadline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold uppercase text-neutral-400">Desktop Hero Video (16:9 MP4)</label>
            <input
              value={site.heroDesktopVideo}
              onChange={(e) => setSite({ ...site, heroDesktopVideo: e.target.value })}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold uppercase text-neutral-400">Mobile Hero Video (9:16 MP4)</label>
            <input
              value={site.heroMobileVideo}
              onChange={(e) => setSite({ ...site, heroMobileVideo: e.target.value })}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-6 space-y-4">
        <h2 className="font-editorial text-xl font-semibold text-white">About Us — Vision, Mission &amp; Strengths</h2>
        <textarea
          rows={2}
          value={site.aboutIntro}
          onChange={(e) => setSite({ ...site, aboutIntro: e.target.value })}
          className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-2.5 text-sm text-white"
        />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase text-[#D4AF37]">Vision</label>
            <input
              value={site.visionTitle}
              onChange={(e) => setSite({ ...site, visionTitle: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2 text-xs font-semibold text-white"
            />
            <textarea
              rows={3}
              value={site.visionText}
              onChange={(e) => setSite({ ...site, visionText: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2 text-xs text-neutral-300"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase text-[#D4AF37]">Mission</label>
            <input
              value={site.missionTitle}
              onChange={(e) => setSite({ ...site, missionTitle: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2 text-xs font-semibold text-white"
            />
            <textarea
              rows={3}
              value={site.missionText}
              onChange={(e) => setSite({ ...site, missionText: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2 text-xs text-neutral-300"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase text-[#D4AF37]">Strengths</label>
            <input
              value={site.strengthsTitle}
              onChange={(e) => setSite({ ...site, strengthsTitle: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2 text-xs font-semibold text-white"
            />
            <textarea
              rows={3}
              value={site.strengthsText}
              onChange={(e) => setSite({ ...site, strengthsText: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#151515] px-3 py-2 text-xs text-neutral-300"
            />
          </div>
        </div>
      </section>
    </form>
  );
}
