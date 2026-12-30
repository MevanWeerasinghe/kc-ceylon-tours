"use client";

import { useEffect, useState } from "react";
import { Upload, Copy, Trash2, Check, Cloud, Film, Image as ImageIcon } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { MediaAsset } from "@/lib/types";

export default function AdminMediaLibraryPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [provider, setProvider] = useState("local");
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState("");

  const load = () => {
    apiFetch<{ assets: MediaAsset[]; storage: { activeProvider: string } }>("/api/media")
      .then((res) => {
        setAssets(res.assets);
        setProvider(res.storage?.activeProvider || "local");
      })
      .catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", file.type.startsWith("video/") ? "reels" : "gallery");
        await apiFetch("/api/media/upload", { method: "POST", body: fd });
      }
      load();
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = (asset: MediaAsset) => {
    navigator.clipboard.writeText(asset.url);
    setCopiedId(asset._id);
    setTimeout(() => setCopiedId(""), 2000);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this media file?")) return;
    await apiFetch(`/api/media/${id}`, { method: "DELETE" });
    load();
  };

  const visible =
    filter === "all" ? assets : assets.filter((a) => a.mediaType === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Photos &amp; HD Videos Hub
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Media Library ({assets.length})
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#0e0e0e] px-4 py-2 text-xs font-semibold text-[#F3D97A]">
          <Cloud className="h-4 w-4 text-[#D4AF37]" />
          Active Storage: <span className="uppercase">{provider}</span>
        </div>
      </div>

      {/* Drag & Drop Upload Zone */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D4AF37]/45 bg-[#110f0a] px-6 py-10 text-center transition-colors hover:bg-[#17140d]">
        <Upload className="h-8 w-8 text-[#D4AF37]" />
        <p className="mt-3 text-sm font-semibold text-white">
          {uploading ? "Uploading to storage..." : "Drop Photos or HD MP4 Videos Here — or Click to Browse"}
        </p>
        <p className="mt-1 text-xs text-neutral-400">
          Supports JPG, PNG, WebP, MP4, WebM up to 100 MB. Set <code className="text-[#F3D97A]">STORAGE_PROVIDER=cloudinary</code> or <code className="text-[#F3D97A]">r2</code> in <code className="text-neutral-200">api/.env</code> for cloud CDN.
        </p>
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={(e) => handleUpload(e.target.files)}
        />
      </label>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(
          [
            ["all", `All (${assets.length})`],
            ["image", `Photos (${assets.filter((a) => a.mediaType === "image").length})`],
            ["video", `Videos (${assets.filter((a) => a.mediaType === "video").length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
              filter === k
                ? "border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3D97A]"
                : "border border-white/10 bg-[#0e0e0e] text-neutral-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Asset Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((asset) => (
          <div
            key={asset._id}
            className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0e0e0e]"
          >
            <div className="relative aspect-[16/10] bg-black">
              {asset.mediaType === "video" ? (
                <video
                  src={asset.url}
                  poster={asset.posterUrl}
                  controls
                  className="h-full w-full object-cover"
                />
              ) : (
                <img src={asset.url} alt={asset.title} className="h-full w-full object-cover" />
              )}
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#F3D97A]">
                {asset.mediaType === "video" ? (
                  <Film className="h-3 w-3" />
                ) : (
                  <ImageIcon className="h-3 w-3" />
                )}
                {asset.mediaType}
              </span>
            </div>

            <div className="p-3.5">
              <p className="truncate text-sm font-semibold text-white">{asset.title}</p>
              <p className="mt-0.5 truncate text-[11px] text-neutral-400">
                {asset.provider.toUpperCase()} • {(asset.sizeBytes / (1024 * 1024)).toFixed(2)} MB
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => copyUrl(asset)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 py-1.5 text-xs font-semibold text-[#F3D97A]"
                >
                  {copiedId === asset._id ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied URL
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy URL
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => remove(asset._id)}
                  className="rounded-lg border border-red-500/25 bg-red-500/10 p-1.5 text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
