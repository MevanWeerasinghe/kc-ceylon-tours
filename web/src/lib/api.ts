import { getDemoDb } from "./demoStore";
import type { Activity, Destination, SiteContent, Testimonial, Tour } from "./types";

const CONFIGURED_API = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/+$/, "");

export function getApiBase(): string {
  // In browser, if no external API URL is configured (e.g. Vercel instant preview), use same-origin /api/*
  if (typeof window !== "undefined") {
    return CONFIGURED_API;
  }
  return CONFIGURED_API;
}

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

  const base = getApiBase();
  const res = await fetch(`${base}${path}`, {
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
  if (!CONFIGURED_API) return getDemoDb().site;
  try {
    const data = await apiFetch<{ site: SiteContent }>("/api/site");
    return data.site || getDemoDb().site;
  } catch {
    return getDemoDb().site;
  }
}

export async function getPublicTours(type?: "round" | "day"): Promise<Tour[]> {
  if (!CONFIGURED_API) {
    const list = getDemoDb().tours.filter((t) => t.status === "published");
    return type ? list.filter((t) => t.type === type) : list;
  }
  try {
    const q = type ? `?type=${type}` : "";
    const data = await apiFetch<{ tours: Tour[] }>(`/api/tours${q}`);
    return data.tours;
  } catch {
    const list = getDemoDb().tours.filter((t) => t.status === "published");
    return type ? list.filter((t) => t.type === type) : list;
  }
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  if (!CONFIGURED_API) {
    return (
      getDemoDb().tours.find((t) => t.slug === slug) ||
      getDemoDb().tours[0] ||
      null
    );
  }
  try {
    const data = await apiFetch<{ tour: Tour }>(`/api/tours/${slug}`);
    return data.tour;
  } catch {
    return (
      getDemoDb().tours.find((t) => t.slug === slug) ||
      getDemoDb().tours[0] ||
      null
    );
  }
}

export async function getPublicDestinations(): Promise<Destination[]> {
  if (!CONFIGURED_API) {
    return getDemoDb().destinations.filter((d) => d.status === "published");
  }
  try {
    const data = await apiFetch<{ destinations: Destination[] }>("/api/destinations");
    return data.destinations;
  } catch {
    return getDemoDb().destinations.filter((d) => d.status === "published");
  }
}

export async function getPublicActivities(): Promise<Activity[]> {
  if (!CONFIGURED_API) {
    return getDemoDb().activities.filter((a) => a.status === "published");
  }
  try {
    const data = await apiFetch<{ activities: Activity[] }>("/api/activities");
    return data.activities;
  } catch {
    return getDemoDb().activities.filter((a) => a.status === "published");
  }
}

export async function getPublicTestimonials(): Promise<Testimonial[]> {
  if (!CONFIGURED_API) {
    return getDemoDb().testimonials.filter((t) => t.status === "published");
  }
  try {
    const data = await apiFetch<{ testimonials: Testimonial[] }>("/api/testimonials");
    return data.testimonials;
  } catch {
    return getDemoDb().testimonials.filter((t) => t.status === "published");
  }
}
