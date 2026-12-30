import mongoose, { Schema, Document } from "mongoose";

export interface IMediaAsset extends Document {
  title: string;
  fileName: string;
  mediaType: "image" | "video";
  mimeType: string;
  url: string;
  posterUrl?: string;
  provider: "local" | "cloudinary" | "r2";
  providerPublicId?: string;
  sizeBytes: number;
  folder: string;
  tags: string[];
  createdAt: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    title: { type: String, required: true, trim: true },
    fileName: { type: String, required: true },
    mediaType: { type: String, enum: ["image", "video"], required: true, index: true },
    mimeType: { type: String, required: true },
    url: { type: String, required: true },
    posterUrl: { type: String, default: "" },
    provider: { type: String, enum: ["local", "cloudinary", "r2"], default: "local" },
    providerPublicId: { type: String, default: "" },
    sizeBytes: { type: Number, default: 0 },
    folder: { type: String, default: "general" },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const MediaAsset = mongoose.model<IMediaAsset>("MediaAsset", MediaAssetSchema);
