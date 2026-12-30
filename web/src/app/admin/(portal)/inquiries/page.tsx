"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, Calendar, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Inquiry } from "@/lib/types";

const STATUSES = ["new", "reviewing", "quote_sent", "confirmed", "archived"] as const;

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [filter, setFilter] = useState("all");

  const load = () => {
    apiFetch<{ inquiries: Inquiry[] }>("/api/inquiries")
      .then((res) => setItems(res.inquiries))
      .catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await apiFetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    await apiFetch(`/api/inquiries/${id}`, { method: "DELETE" });
    load();
  };

  const visible = filter === "all" ? items : items.filter((i) => i.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
          Concierge CRM Pipeline
        </p>
        <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
          Tailor-Made &amp; Tour Inquiries ({items.length})
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", ...STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
              filter === st
                ? "border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3D97A]"
                : "border border-white/10 bg-[#0e0e0e] text-neutral-400"
            }`}
          >
            {st.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map((lead) => (
          <div
            key={lead._id}
            className="rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e] p-5"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#F3D97A]">
                    {lead.kind.replace("_", " ")}
                  </span>
                  {lead.durationDays && (
                    <span className="text-xs text-neutral-400">{lead.durationDays} Days</span>
                  )}
                  {lead.accommodationTier && (
                    <span className="text-xs text-[#F3D97A]">• {lead.accommodationTier}</span>
                  )}
                </div>
                <h2 className="mt-1.5 text-lg font-semibold text-white">{lead.fullName}</h2>
                <div className="mt-1 flex flex-wrap gap-4 text-xs text-neutral-400">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-[#D4AF37]" /> {lead.email}
                  </span>
                  {lead.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#D4AF37]" /> {lead.phone}
                    </span>
                  )}
                  {lead.travelDate && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> {lead.travelDate}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={lead.status}
                  onChange={(e) => updateStatus(lead._id, e.target.value)}
                  className="rounded-xl border border-[#D4AF37]/40 bg-[#151515] px-3 py-2 text-xs font-semibold uppercase text-[#F3D97A]"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.replace("_", " ")}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => remove(lead._id)}
                  className="rounded-xl border border-red-500/25 bg-red-500/10 p-2 text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {lead.message && (
              <p className="mt-4 rounded-xl border border-white/10 bg-[#141414] p-3.5 text-sm text-neutral-300">
                {lead.message}
              </p>
            )}

            {(lead.experiences?.length > 0 || lead.regions?.length > 0) && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[...(lead.experiences || []), ...(lead.regions || [])].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] text-[#F3D97A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
