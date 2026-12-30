import { Router } from "express";
import { z } from "zod";
import { Activity } from "../models/Activity";
import { requireAuth } from "../middleware/auth";

const router = Router();

const toSlug = (text: string) =>
  text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const activitySchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  category: z.enum([
    "Wildlife",
    "Highlands",
    "Heritage",
    "Ocean & Wellness",
    "Culinary & Crafts",
    "Adventure",
  ]),
  summary: z.string().min(4),
  description: z.string().min(5),
  duration: z.string().optional().default("Half Day"),
  location: z.string().min(2),
  heroImage: z.string().min(1),
  videoUrl: z.string().optional().default(""),
  featured: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("published"),
  order: z.number().int().optional().default(0),
});

router.get("/", async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {};
    if (req.query.includeDrafts !== "true") filter.status = "published";
    if (typeof req.query.category === "string" && req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }
    const activities = await Activity.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    res.json({ activities });
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = activitySchema.parse(req.body);
    const slug = data.slug ? toSlug(data.slug) : toSlug(data.title);
    const activity = await Activity.create({ ...data, slug });
    res.status(201).json({ activity });
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const data = activitySchema.partial().parse(req.body);
    if (data.slug) data.slug = toSlug(data.slug);
    const activity = await Activity.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!activity) {
      res.status(404).json({ error: "Activity not found" });
      return;
    }
    res.json({ activity });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    await Activity.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
