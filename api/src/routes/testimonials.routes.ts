import { Router } from "express";
import { z } from "zod";
import { Testimonial } from "../models/Testimonial";
import { requireAuth } from "../middleware/auth";

const router = Router();

const testimonialSchema = z.object({
  guestName: z.string().min(2),
  origin: z.string().min(2),
  tripTitle: z.string().min(2),
  rating: z.number().int().min(1).max(5).optional().default(5),
  quote: z.string().min(10),
  avatarUrl: z.string().min(1),
  videoUrl: z.string().optional().default(""),
  verified: z.boolean().optional().default(true),
  featured: z.boolean().optional().default(true),
  status: z.enum(["published", "draft"]).optional().default("published"),
});

router.get("/", async (req, res, next) => {
  try {
    const filter = req.query.includeDrafts === "true" ? {} : { status: "published" };
    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ testimonials });
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = testimonialSchema.parse(req.body);
    const testimonial = await Testimonial.create(data);
    res.status(201).json({ testimonial });
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const data = testimonialSchema.partial().parse(req.body);
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) {
      res.status(404).json({ error: "Testimonial not found" });
      return;
    }
    res.json({ testimonial });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
