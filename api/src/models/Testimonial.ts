import mongoose, { Schema, Document } from "mongoose";

export interface ITestimonial extends Document {
  guestName: string;
  origin: string;
  tripTitle: string;
  rating: number;
  quote: string;
  avatarUrl: string;
  videoUrl?: string;
  verified: boolean;
  featured: boolean;
  status: "published" | "draft";
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    guestName: { type: String, required: true, trim: true },
    origin: { type: String, required: true },
    tripTitle: { type: String, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    quote: { type: String, required: true },
    avatarUrl: { type: String, required: true },
    videoUrl: { type: String, default: "" },
    verified: { type: Boolean, default: true },
    featured: { type: Boolean, default: true },
    status: { type: String, enum: ["published", "draft"], default: "published" },
  },
  { timestamps: true }
);

export const Testimonial = mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
