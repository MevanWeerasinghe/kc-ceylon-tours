export interface ItineraryDay {
  dayNumber: number;
  title: string;
  location: string;
  description: string;
  highlights: string[];
  imageUrl?: string;
}

export interface Tour {
  _id: string;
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
  itinerary: ItineraryDay[];
  featured: boolean;
  status: "published" | "draft";
  order: number;
}

export interface Destination {
  _id: string;
  name: string;
  slug: string;
  region:
    | "Cultural Triangle"
    | "Tea Highlands"
    | "Wildlife Parks"
    | "Southern Coast"
    | "East & North Coast";
  shortTagline: string;
  description: string;
  bestTimeToVisit: string;
  heroImage: string;
  galleryImages: string[];
  videoUrl?: string;
  highlights: string[];
  mapCoords?: { x: number; y: number };
  featured: boolean;
  status: "published" | "draft";
}

export interface Activity {
  _id: string;
  title: string;
  slug: string;
  category:
    | "Wildlife"
    | "Highlands"
    | "Heritage"
    | "Ocean & Wellness"
    | "Culinary & Crafts"
    | "Adventure";
  summary: string;
  description: string;
  duration: string;
  location: string;
  heroImage: string;
  videoUrl?: string;
  featured: boolean;
  status: "published" | "draft";
}

export interface Testimonial {
  _id: string;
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

export interface Inquiry {
  _id: string;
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
  createdAt: string;
}

export interface MediaAsset {
  _id: string;
  title: string;
  fileName: string;
  mediaType: "image" | "video";
  mimeType: string;
  url: string;
  posterUrl?: string;
  provider: "local" | "cloudinary" | "r2";
  sizeBytes: number;
  folder: string;
  tags: string[];
  createdAt: string;
}

export interface FeaturedFilm {
  title: string;
  duration: string;
  location: string;
  videoUrl: string;
  posterUrl: string;
}

export interface SiteContent {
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
  featuredFilms: FeaturedFilm[];
}
