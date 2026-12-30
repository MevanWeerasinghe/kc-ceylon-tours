import mongoose, { Schema, Document } from "mongoose";

export interface ISiteContent extends Document {
  key: string;
  brandName: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroDesktopVideo: string;
  heroMobileVideo: string;
  heroPosterImage: string;
  aboutIntro: string;
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionText: string;
  strengthsTitle: string;
  strengthsText: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  officeAddress: string;
  featuredFilms: Array<{
    title: string;
    duration: string;
    location: string;
    videoUrl: string;
    posterUrl: string;
  }>;
}

const SiteContentSchema = new Schema<ISiteContent>(
  {
    key: { type: String, default: "main", unique: true },
    brandName: { type: String, default: "KC Ceylon Tours" },
    tagline: { type: String, default: "Discover the Soul of Sri Lanka." },
    heroEyebrow: { type: String, default: "BESPOKE SRI LANKAN JOURNEYS" },
    heroHeadline: { type: String, default: "Discover the Soul of Sri Lanka." },
    heroSubheadline: {
      type: String,
      default:
        "Private chauffeur-guided expeditions, boutique heritage villas & curated wildlife encounters crafted for discerning travelers.",
    },
    heroDesktopVideo: { type: String, default: "/media/videos/01-hero-discover-ceylon.mp4" },
    heroMobileVideo: { type: String, default: "/media/videos/03-mobile-ceylon-vertical-reel.mp4" },
    heroPosterImage: { type: String, default: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg" },
    aboutIntro: {
      type: String,
      default:
        "Learn more about our passion for crafting memorable journeys and authentic Sri Lankan experiences — combining warm island hospitality with private luxury access.",
    },
    visionTitle: { type: String, default: "We Craft Engaging Journeys" },
    visionText: {
      type: String,
      default:
        "Inspiring deep, authentic connections with Sri Lanka's ancient kingdoms, misty highlands, wild sanctuaries, and warm island soul.",
    },
    missionTitle: { type: String, default: "Experiences That Exceed Expectations" },
    missionText: {
      type: String,
      default:
        "Delivering seamless, thoughtfully curated journeys led by seasoned chauffeur-guides and hosted in Sri Lanka's finest heritage villas and boutique retreats.",
    },
    strengthsTitle: { type: String, default: "Expertise, Innovation & Personal Focus" },
    strengthsText: {
      type: String,
      default:
        "Leveraging deep local mastery, modern concierge planning, and 24/7 dedicated guest care across every mile of your island journey.",
    },
    contactEmail: { type: String, default: "concierge@kcceylontours.com" },
    contactPhone: { type: String, default: "+94 11 268 4490" },
    whatsappNumber: { type: String, default: "94771234567" },
    officeAddress: { type: String, default: "42 Horton Place, Colombo 07, Sri Lanka" },
    featuredFilms: {
      type: [
        {
          title: String,
          duration: String,
          location: String,
          videoUrl: String,
          posterUrl: String,
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

export const SiteContent = mongoose.model<ISiteContent>("SiteContent", SiteContentSchema);
