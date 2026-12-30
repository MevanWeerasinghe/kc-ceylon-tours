import mongoose, { Schema, Document } from "mongoose";

export interface IItineraryDay {
  dayNumber: number;
  title: string;
  location: string;
  description: string;
  highlights: string[];
  imageUrl?: string;
}

export interface ITour extends Document {
  title: string;
  slug: string;
  type: "round" | "day";
  tagline: string;
  summary: string;
  description: string;
  durationDays: number;
  durationLabel: string;
  startingPriceUsd: number;
  pricingMode: "starting_from" | "on_request";
  heroImage: string;
  heroVideo?: string;
  galleryImages: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  destinationSlugs: string[];
  activitySlugs: string[];
  routeStops: string[];
  itinerary: IItineraryDay[];
  featured: boolean;
  status: "published" | "draft";
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ItineraryDaySchema = new Schema<IItineraryDay>(
  {
    dayNumber: { type: Number, required: true },
    title: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    highlights: { type: [String], default: [] },
    imageUrl: { type: String },
  },
  { _id: false }
);

const TourSchema = new Schema<ITour>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    type: { type: String, enum: ["round", "day"], required: true, index: true },
    tagline: { type: String, default: "" },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    durationDays: { type: Number, required: true, min: 1 },
    durationLabel: { type: String, required: true },
    startingPriceUsd: { type: Number, default: 0 },
    pricingMode: { type: String, enum: ["starting_from", "on_request"], default: "starting_from" },
    heroImage: { type: String, required: true },
    heroVideo: { type: String, default: "" },
    galleryImages: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    inclusions: { type: [String], default: [] },
    exclusions: { type: [String], default: [] },
    destinationSlugs: { type: [String], default: [] },
    activitySlugs: { type: [String], default: [] },
    routeStops: { type: [String], default: [] },
    itinerary: { type: [ItineraryDaySchema], default: [] },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["published", "draft"], default: "published", index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Tour = mongoose.model<ITour>("Tour", TourSchema);
