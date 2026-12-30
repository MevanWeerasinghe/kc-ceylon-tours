import mongoose, { Schema, Document } from "mongoose";

export interface IDestination extends Document {
  name: string;
  slug: string;
  region: "Cultural Triangle" | "Tea Highlands" | "Wildlife Parks" | "Southern Coast" | "East & North Coast";
  shortTagline: string;
  description: string;
  bestTimeToVisit: string;
  heroImage: string;
  galleryImages: string[];
  videoUrl?: string;
  highlights: string[];
  mapCoords: { x: number; y: number };
  featured: boolean;
  status: "published" | "draft";
  order: number;
}

const DestinationSchema = new Schema<IDestination>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    region: {
      type: String,
      enum: ["Cultural Triangle", "Tea Highlands", "Wildlife Parks", "Southern Coast", "East & North Coast"],
      required: true,
      index: true,
    },
    shortTagline: { type: String, required: true },
    description: { type: String, required: true },
    bestTimeToVisit: { type: String, default: "December – April" },
    heroImage: { type: String, required: true },
    galleryImages: { type: [String], default: [] },
    videoUrl: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    mapCoords: {
      x: { type: Number, default: 110 },
      y: { type: Number, default: 130 },
    },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Destination = mongoose.model<IDestination>("Destination", DestinationSchema);
