"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Map,
  Inbox,
  Image as ImageIcon,
  Plus,
  Upload,
  Database,
  Cloud,
  ArrowRight,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Inquiry, Tour } from "@/lib/types";

interface DashboardPayload {
  kpis: {
    totalTours: number;
    roundToursCount: number;
    dayToursCount: number;
    destinationsCount: number;
    activitiesCount: number;
    inquiriesCount: number;
    newInquiriesCount: number;
    totalMedia: number;
    photosCount: number;
    videosCount: number;
  };
  recentTours: Tour[];
  recentInquiries: Inquiry[];
  system: {
    databaseMode: string;
    storage: {
      activeProvider: string;
      cloudinaryReady: boolean;
      r2Ready: boolean;
    };
  };
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadNote, setUploadNote] = useState("");

  const load = () => {
    apiFetch<DashboardPayload>("/api/dashboard").then(setData).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleQuickUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadNote("");
    try {
      const fd = new FormData();
      fd.append("file", files[0]);
      fd.append("folder", "quick-uploads");
      await apiFetch("/api/media/upload", { method: "POST", body: fd });
      setUploadNote(`Uploaded "${files[0].name}" to Media Library.`);
      load();
    } catch (err) {
      setUploadNote(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const kpis = data?.kpis;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            KC Ceylon Tours • Admin Overview
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Content Overview
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {data?.system && (
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e0e0e] px-3.5 py-2 text-xs text-neutral-300">
              <Database className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{data.system.databaseMode}</span>
              <span className="text-neutral-600">•</span>
              <Cloud className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="uppercase">{data.system.storage.activeProvider}</span>
            </div>
          )}
          <Link
            href="/admin/tours/new"
            className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm"
          >
            <Plus className="h-4 w-4" /> New Tour
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            icon: Compass,
            label: "Active Tours",
            value: kpis?.totalTours ?? "—",
            sub: kpis ? `${kpis.roundToursCount} Round • ${kpis.dayToursCount} Day` : "Loading...",
          },
          {
            icon: Map,
            label: "Destinations",
            value: kpis?.destinationsCount ?? "—",
            sub: `${kpis?.activitiesCount ?? 0} Curated Activities live`,
          },
          {
            icon: Inbox,
            label: "Tailor-Made Leads",
            value: kpis?.inquiriesCount ?? "—",
            sub: `${kpis?.newInquiriesCount ?? 0} awaiting quote`,
          },
          {
            icon: ImageIcon,
            label: "Media Assets",
            value: kpis?.totalMedia ?? "—",
            sub: kpis ? `${kpis.photosCount} Photos • ${kpis.videosCount} Videos` : "Loading...",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#F3D97A]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-neutral-400">{card.label}</span>
              </div>
              <p className="mt-4 text-3xl font-bold text-white">{card.value}</p>
              <p className="mt-1 text-xs text-[#F3D97A]/85">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Main Split: Tours Table (65%) + Inquiries & Quick Upload (35%) */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Tours & Experiences Table */}
        <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5 sm:p-6 xl:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-semibold text-white">
              Tours &amp; Experiences Manager
            </h2>
            <Link
              href="/admin/tours"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3D97A] hover:text-[#D4AF37]"
            >
              Manage All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {(data?.recentTours || []).map((tour) => (
              <Link
                key={tour._id}
                href={`/admin/tours/${tour._id}`}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#141414] p-3.5 transition-colors hover:border-[#D4AF37]/45 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={tour.heroImage}
                    alt={tour.title}
                    className="h-14 w-20 shrink-0 rounded-lg border border-[#D4AF37]/25 object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{tour.title}</p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      {tour.type === "round" ? "Round Tour" : "Day Tour"} • {tour.durationLabel} •{" "}
                      {tour.galleryImages.length} Photos {tour.heroVideo ? "• 1 Video" : ""}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    tour.status === "published"
                      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                      : "border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F3D97A]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      tour.status === "published" ? "bg-emerald-400" : "bg-[#D4AF37]"
                    }`}
                  />
                  {tour.status === "published" ? "Published" : "Draft"}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Right Column: Recent Leads + Quick Upload */}
        <div className="space-y-6 xl:col-span-4">
          <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-semibold text-white">
                Recent Tailor-Made Leads
              </h2>
              <Link href="/admin/inquiries" className="text-xs font-semibold text-[#F3D97A]">
                View All →
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {(data?.recentInquiries || []).slice(0, 4).map((lead) => (
                <Link
                  key={lead._id}
                  href="/admin/inquiries"
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141414] p-3.5 hover:border-[#D4AF37]/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{lead.fullName}</p>
                    <p className="truncate text-xs text-neutral-400">
                      {lead.durationDays ? `${lead.durationDays} Days • ` : ""}
                      {lead.experiences?.[0] || lead.tourTitle || "Concierge Inquiry"}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-1 text-[10.5px] font-bold uppercase text-[#F3D97A]">
                    {lead.status.replace("_", " ")}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5">
            <h3 className="font-editorial text-lg font-semibold text-white">
              Media Library Quick Upload
            </h3>
            <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D4AF37]/50 bg-[#14120c] px-4 py-7 text-center hover:bg-[#1a1710]">
              <Upload className="h-6 w-6 text-[#D4AF37]" />
              <span className="mt-2 text-xs font-semibold text-white">
                {uploading ? "Uploading media..." : "Click to upload Photo or HD Video"}
              </span>
              <span className="mt-1 text-[11px] text-neutral-400">
                Supports JPG, WebP, PNG, MP4 (up to 100 MB)
              </span>
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => handleQuickUpload(e.target.files)}
              />
            </label>
            {uploadNote && (
              <p className="mt-2.5 text-xs font-medium text-[#F3D97A]">{uploadNote}</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
