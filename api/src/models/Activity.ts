import mongoose, { Schema, Document } from "mongoose";

export interface IActivity extends Document {
  title: string;
  slug: string;
  category: "Wildlife" | "Highlands" | "Heritage" | "Ocean & Wellness" | "Culinary & Crafts" | "Adventure";
  summary: string;
  description: string;
  duration: string;
  location: string;
  heroImage: string;
  videoUrl?: string;
  featured: boolean;
  status: "published" | "draft";
  order: number;
}

const ActivitySchema = new Schema<IActivity>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      enum: ["Wildlife", "Highlands", "Heritage", "Ocean & Wellness", "Culinary & Crafts", "Adventure"],
      required: true,
      index: true,
    },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: String, default: "Half Day" },
    location: { type: String, required: true },
    heroImage: { type: String, required: true },
    videoUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Activity = mongoose.model<IActivity>("Activity", ActivitySchema);
