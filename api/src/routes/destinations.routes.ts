import { Router } from "express";
import { z } from "zod";
import { Destination } from "../models/Destination";
import { requireAuth } from "../middleware/auth";

const router = Router();

const toSlug = (text: string) =>
  text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const destinationSchema = z.object({
  name: z.string().min(2),
  slug: z.string().optional(),
  region: z.enum([
    "Cultural Triangle",
    "Tea Highlands",
    "Wildlife Parks",
    "Southern Coast",
    "East & North Coast",
  ]),
  shortTagline: z.string().min(4),
  description: z.string().min(5),
  bestTimeToVisit: z.string().optional().default("December – April"),
  heroImage: z.string().min(1),
  galleryImages: z.array(z.string()).optional().default([]),
  videoUrl: z.string().optional().default(""),
  highlights: z.array(z.string()).optional().default([]),
  featured: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("published"),
  order: z.number().int().optional().default(0),
});

router.get("/", async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {};
    if (req.query.includeDrafts !== "true") filter.status = "published";
    if (typeof req.query.region === "string" && req.query.region && req.query.region !== "All") {
      filter.region = req.query.region;
    }
    const destinations = await Destination.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    res.json({ destinations });
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = destinationSchema.parse(req.body);
    const slug = data.slug ? toSlug(data.slug) : toSlug(data.name);
    const destination = await Destination.create({ ...data, slug });
    res.status(201).json({ destination });
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const data = destinationSchema.partial().parse(req.body);
    if (data.slug) data.slug = toSlug(data.slug);
    const destination = await Destination.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!destination) {
      res.status(404).json({ error: "Destination not found" });
      return;
    }
    res.json({ destination });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
