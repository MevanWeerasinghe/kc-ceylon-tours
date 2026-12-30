import { NextRequest, NextResponse } from "next/server";
import { DEMO_ADMIN_TOKEN, DEMO_ADMIN_USER, getDemoDb } from "@/lib/demoStore";

const toSlug = (text: string) =>
  text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function isAuthed(req: NextRequest): boolean {
  const cookie = req.cookies.get("kc_token")?.value;
  const auth = req.headers.get("authorization");
  const bearer = auth?.startsWith("Bearer ") ? auth.slice(7) : "";
  return cookie === DEMO_ADMIN_TOKEN || bearer === DEMO_ADMIN_TOKEN;
}

function unauth() {
  return NextResponse.json({ error: "Authentication required" }, { status: 401 });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const [resource, id] = path;
  const db = getDemoDb();
  const sp = req.nextUrl.searchParams;

  if (resource === "health") {
    return NextResponse.json({
      ok: true,
      service: "kc-ceylon-tours-vercel-api",
      mode: "preview-in-memory",
    });
  }

  if (resource === "auth" && id === "me") {
    if (!isAuthed(req)) return unauth();
    return NextResponse.json({ user: DEMO_ADMIN_USER });
  }

  if (resource === "site") {
    return NextResponse.json({ site: db.site });
  }

  if (resource === "tours") {
    if (id) {
      const tour = db.tours.find((t) => t._id === id || t.slug === id);
      if (!tour) return NextResponse.json({ error: "Tour not found" }, { status: 404 });
      return NextResponse.json({ tour });
    }
    const type = sp.get("type");
    const includeDrafts = sp.get("includeDrafts") === "true";
    const tours = db.tours.filter((t) => {
      if (type && t.type !== type) return false;
      if (!includeDrafts && t.status !== "published") return false;
      return true;
    });
    return NextResponse.json({ tours });
  }

  if (resource === "destinations") {
    const includeDrafts = sp.get("includeDrafts") === "true";
    const region = sp.get("region");
    const destinations = db.destinations.filter((d) => {
      if (!includeDrafts && d.status !== "published") return false;
      if (region && region !== "All" && d.region !== region) return false;
      return true;
    });
    return NextResponse.json({ destinations });
  }

  if (resource === "activities") {
    const includeDrafts = sp.get("includeDrafts") === "true";
    const activities = db.activities.filter((a) => includeDrafts || a.status === "published");
    return NextResponse.json({ activities });
  }

  if (resource === "testimonials") {
    const includeDrafts = sp.get("includeDrafts") === "true";
    const testimonials = db.testimonials.filter((t) => includeDrafts || t.status === "published");
    return NextResponse.json({ testimonials });
  }

  if (resource === "inquiries") {
    if (!isAuthed(req)) return unauth();
    return NextResponse.json({ inquiries: db.inquiries });
  }

  if (resource === "media") {
    if (!isAuthed(req)) return unauth();
    return NextResponse.json({
      assets: db.media,
      storage: { activeProvider: "vercel-preview", cloudinaryReady: false, r2Ready: false },
    });
  }

  if (resource === "dashboard") {
    if (!isAuthed(req)) return unauth();
    const roundToursCount = db.tours.filter((t) => t.type === "round").length;
    const dayToursCount = db.tours.filter((t) => t.type === "day").length;
    const photosCount = db.media.filter((m) => m.mediaType === "image").length;
    const videosCount = db.media.filter((m) => m.mediaType === "video").length;
    return NextResponse.json({
      kpis: {
        totalTours: db.tours.length,
        roundToursCount,
        dayToursCount,
        destinationsCount: db.destinations.length,
        activitiesCount: db.activities.length,
        inquiriesCount: db.inquiries.length,
        newInquiriesCount: db.inquiries.filter((i) => i.status === "new").length,
        totalMedia: db.media.length,
        photosCount,
        videosCount,
        testimonialsCount: db.testimonials.length,
      },
      recentTours: db.tours.slice(0, 8),
      recentInquiries: db.inquiries.slice(0, 6),
      system: {
        databaseMode: "Vercel Preview Store (connect Atlas for persistence)",
        storage: { activeProvider: "preview", cloudinaryReady: false, r2Ready: false },
      },
    });
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const [resource, sub] = path;
  const db = getDemoDb();

  if (resource === "auth" && sub === "login") {
    const body = await req.json().catch(() => ({}));
    const adminEmail = process.env.ADMIN_EMAIL || "admin@kcceylontours.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "KCCeylon@2026";
    if (
      String(body.email || "").toLowerCase() === adminEmail.toLowerCase() &&
      String(body.password || "") === adminPassword
    ) {
      const res = NextResponse.json({ token: DEMO_ADMIN_TOKEN, user: DEMO_ADMIN_USER });
      res.cookies.set("kc_token", DEMO_ADMIN_TOKEN, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
      return res;
    }
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  if (resource === "auth" && sub === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete("kc_token");
    return res;
  }

  if (resource === "inquiries") {
    const body = await req.json();
    const inquiry = {
      _id: `inq-${Date.now()}`,
      kind: body.kind || "tailor_made",
      fullName: body.fullName || "Guest",
      email: body.email || "",
      phone: body.phone || "",
      country: body.country || "",
      travelDate: body.travelDate || "",
      durationDays: body.durationDays,
      travelers: body.travelers || "",
      accommodationTier: body.accommodationTier || "",
      experiences: body.experiences || [],
      regions: body.regions || [],
      tourSlug: body.tourSlug || "",
      tourTitle: body.tourTitle || "",
      message: body.message || "",
      status: "new" as const,
      createdAt: new Date().toISOString(),
    };
    db.inquiries.unshift(inquiry);
    return NextResponse.json(
      {
        inquiry,
        message: "Thank you. Your dedicated Sri Lanka specialist will respond within 24 hours.",
      },
      { status: 201 }
    );
  }

  if (!isAuthed(req)) return unauth();

  if (resource === "tours") {
    const body = await req.json();
    const tour = {
      ...body,
      _id: `tour-${Date.now()}`,
      slug: body.slug ? toSlug(body.slug) : toSlug(body.title || `tour-${Date.now()}`),
      order: db.tours.length + 1,
    };
    db.tours.unshift(tour);
    return NextResponse.json({ tour }, { status: 201 });
  }

  if (resource === "destinations") {
    const body = await req.json();
    const destination = {
      ...body,
      _id: `dest-${Date.now()}`,
      slug: toSlug(body.name || `dest-${Date.now()}`),
      galleryImages: [body.heroImage],
      highlights: [],
      featured: true,
      status: "published" as const,
    };
    db.destinations.unshift(destination);
    return NextResponse.json({ destination }, { status: 201 });
  }

  if (resource === "activities") {
    const body = await req.json();
    const activity = {
      ...body,
      _id: `act-${Date.now()}`,
      slug: toSlug(body.title || `act-${Date.now()}`),
      featured: true,
      status: "published" as const,
    };
    db.activities.unshift(activity);
    return NextResponse.json({ activity }, { status: 201 });
  }

  if (resource === "testimonials") {
    const body = await req.json();
    const testimonial = {
      ...body,
      _id: `test-${Date.now()}`,
      verified: true,
      featured: true,
      status: "published" as const,
    };
    db.testimonials.unshift(testimonial);
    return NextResponse.json({ testimonial }, { status: 201 });
  }

  if (resource === "media" && sub === "upload") {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    const isVideo = file.type.startsWith("video/");
    const asset = {
      _id: `media-${Date.now()}`,
      title: file.name.replace(/\.[^.]+$/, ""),
      fileName: file.name,
      mediaType: (isVideo ? "video" : "image") as "image" | "video",
      mimeType: file.type || "image/jpeg",
      url: isVideo
        ? "/media/videos/01-hero-discover-ceylon.mp4"
        : "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
      posterUrl: isVideo ? "/media/photos/01-sigiriya-lion-rock-sunrise.jpg" : "",
      provider: "local" as const,
      sizeBytes: file.size,
      folder: String(formData.get("folder") || "uploads"),
      tags: ["preview-upload"],
      createdAt: new Date().toISOString(),
    };
    db.media.unshift(asset);
    return NextResponse.json({ asset }, { status: 201 });
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  if (!isAuthed(req)) return unauth();
  const { path } = await context.params;
  const [resource, id] = path;
  const db = getDemoDb();
  const body = await req.json();

  if (resource === "site") {
    db.site = { ...db.site, ...body };
    return NextResponse.json({ site: db.site });
  }

  if (resource === "tours" && id) {
    const idx = db.tours.findIndex((t) => t._id === id || t.slug === id);
    if (idx === -1) return NextResponse.json({ error: "Tour not found" }, { status: 404 });
    db.tours[idx] = { ...db.tours[idx], ...body };
    return NextResponse.json({ tour: db.tours[idx] });
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  if (!isAuthed(req)) return unauth();
  const { path } = await context.params;
  const [resource, id] = path;
  const db = getDemoDb();
  const body = await req.json();

  if (resource === "inquiries" && id) {
    const idx = db.inquiries.findIndex((i) => i._id === id);
    if (idx === -1) return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    db.inquiries[idx] = { ...db.inquiries[idx], ...body };
    return NextResponse.json({ inquiry: db.inquiries[idx] });
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  if (!isAuthed(req)) return unauth();
  const { path } = await context.params;
  const [resource, id] = path;
  const db = getDemoDb();

  if (resource === "tours") db.tours = db.tours.filter((t) => t._id !== id);
  if (resource === "destinations") db.destinations = db.destinations.filter((d) => d._id !== id);
  if (resource === "activities") db.activities = db.activities.filter((a) => a._id !== id);
  if (resource === "testimonials") db.testimonials = db.testimonials.filter((t) => t._id !== id);
  if (resource === "inquiries") db.inquiries = db.inquiries.filter((i) => i._id !== id);
  if (resource === "media") db.media = db.media.filter((m) => m._id !== id);

  return NextResponse.json({ ok: true });
}
