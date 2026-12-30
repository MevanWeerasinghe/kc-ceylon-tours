import {
  FALLBACK_ACTIVITIES,
  FALLBACK_DESTINATIONS,
  FALLBACK_SITE,
  FALLBACK_TESTIMONIALS,
  FALLBACK_TOURS,
} from "./fallbackData";
import type { Activity, Destination, SiteContent, Testimonial, Tour } from "./types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("kc_admin_token") : null;
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export async function getPublicSiteContent(): Promise<SiteContent> {
  try {
    const data = await apiFetch<{ site: SiteContent }>("/api/site");
    return data.site || FALLBACK_SITE;
  } catch {
    return FALLBACK_SITE;
  }
}

export async function getPublicTours(type?: "round" | "day"): Promise<Tour[]> {
  try {
    const q = type ? `?type=${type}` : "";
    const data = await apiFetch<{ tours: Tour[] }>(`/api/tours${q}`);
    return data.tours;
  } catch {
    return type ? FALLBACK_TOURS.filter((t) => t.type === type) : FALLBACK_TOURS;
  }
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  try {
    const data = await apiFetch<{ tour: Tour }>(`/api/tours/${slug}`);
    return data.tour;
  } catch {
    return FALLBACK_TOURS.find((t) => t.slug === slug) || FALLBACK_TOURS[0] || null;
  }
}

export async function getPublicDestinations(): Promise<Destination[]> {
  try {
    const data = await apiFetch<{ destinations: Destination[] }>("/api/destinations");
    return data.destinations;
  } catch {
    return FALLBACK_DESTINATIONS;
  }
}

export async function getPublicActivities(): Promise<Activity[]> {
  try {
    const data = await apiFetch<{ activities: Activity[] }>("/api/activities");
    return data.activities;
  } catch {
    return FALLBACK_ACTIVITIES;
  }
}

export async function getPublicTestimonials(): Promise<Testimonial[]> {
  try {
    const data = await apiFetch<{ testimonials: Testimonial[] }>("/api/testimonials");
    return data.testimonials;
  } catch {
    return FALLBACK_TESTIMONIALS;
  }
}
