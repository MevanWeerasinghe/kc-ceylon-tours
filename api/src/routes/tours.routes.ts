import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { Tour } from "../models/Tour";
import { requireAuth } from "../middleware/auth";

const router = Router();

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const itineraryDaySchema = z.object({
  dayNumber: z.number().int().min(1),
  title: z.string().min(1),
  location: z.string().min(1),
  description: z.string().min(1),
  highlights: z.array(z.string()).optional().default([]),
  imageUrl: z.string().optional(),
});

const tourPayloadSchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  type: z.enum(["round", "day"]),
  tagline: z.string().optional().default(""),
  summary: z.string().min(5),
  description: z.string().min(5),
  durationDays: z.number().int().min(1),
  durationLabel: z.string().min(1),
  startingPriceUsd: z.number().min(0).optional().default(0),
  pricingMode: z.enum(["starting_from", "on_request"]).optional().default("starting_from"),
  heroImage: z.string().min(1),
  heroVideo: z.string().optional().default(""),
  galleryImages: z.array(z.string()).optional().default([]),
  highlights: z.array(z.string()).optional().default([]),
  inclusions: z.array(z.string()).optional().default([]),
  exclusions: z.array(z.string()).optional().default([]),
  destinationSlugs: z.array(z.string()).optional().default([]),
  activitySlugs: z.array(z.string()).optional().default([]),
  routeStops: z.array(z.string()).optional().default([]),
  itinerary: z.array(itineraryDaySchema).optional().default([]),
  featured: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("published"),
  order: z.number().int().optional().default(0),
});

router.get("/", async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {};
    if (req.query.type === "round" || req.query.type === "day") {
      filter.type = req.query.type;
    }
    if (req.query.includeDrafts !== "true") {
      filter.status = "published";
    }
    if (req.query.featured === "true") {
      filter.featured = true;
    }
    const tours = await Tour.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    res.json({ tours });
  } catch (err) {
    next(err);
  }
});

router.get("/:slugOrId", async (req, res, next) => {
  try {
    const { slugOrId } = req.params;
    const isId = mongoose.Types.ObjectId.isValid(slugOrId);
    const tour = isId
      ? await Tour.findById(slugOrId).lean()
      : await Tour.findOne({ slug: slugOrId.toLowerCase() }).lean();
    if (!tour) {
      res.status(404).json({ error: "Tour not found" });
      return;
    }
    res.json({ tour });
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = tourPayloadSchema.parse(req.body);
    const slug = data.slug ? toSlug(data.slug) : toSlug(data.title);
    const tour = await Tour.create({ ...data, slug });
    res.status(201).json({ tour });
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const data = tourPayloadSchema.partial().parse(req.body);
    if (data.slug) data.slug = toSlug(data.slug);
    const tour = await Tour.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!tour) {
      res.status(404).json({ error: "Tour not found" });
      return;
    }
    res.json({ tour });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const deleted = await Tour.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Tour not found" });
      return;
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
