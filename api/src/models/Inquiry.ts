import mongoose, { Schema, Document } from "mongoose";

export interface IInquiry extends Document {
  kind: "tailor_made" | "tour_quote" | "contact";
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  travelDate?: string;
  durationDays?: number;
  travelers?: string;
  accommodationTier?: string;
  experiences: string[];
  regions: string[];
  tourSlug?: string;
  tourTitle?: string;
  message?: string;
  status: "new" | "reviewing" | "quote_sent" | "confirmed" | "archived";
  internalNotes?: string;
  createdAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    kind: { type: String, enum: ["tailor_made", "tour_quote", "contact"], default: "tailor_made" },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    country: { type: String, default: "" },
    travelDate: { type: String, default: "" },
    durationDays: { type: Number },
    travelers: { type: String, default: "" },
    accommodationTier: { type: String, default: "" },
    experiences: { type: [String], default: [] },
    regions: { type: [String], default: [] },
    tourSlug: { type: String, default: "" },
    tourTitle: { type: String, default: "" },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "reviewing", "quote_sent", "confirmed", "archived"],
      default: "new",
      index: true,
    },
    internalNotes: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model<IInquiry>("Inquiry", InquirySchema);
