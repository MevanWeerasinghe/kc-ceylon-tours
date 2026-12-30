import { Router } from "express";
import { z } from "zod";
import { Inquiry } from "../models/Inquiry";
import { requireAuth } from "../middleware/auth";
import { env } from "../config/env";

const router = Router();

const createInquirySchema = z.object({
  kind: z.enum(["tailor_made", "tour_quote", "contact"]).optional().default("tailor_made"),
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(""),
  country: z.string().optional().default(""),
  travelDate: z.string().optional().default(""),
  durationDays: z.number().int().min(1).max(60).optional(),
  travelers: z.string().optional().default(""),
  accommodationTier: z.string().optional().default(""),
  experiences: z.array(z.string()).optional().default([]),
  regions: z.array(z.string()).optional().default([]),
  tourSlug: z.string().optional().default(""),
  tourTitle: z.string().optional().default(""),
  message: z.string().optional().default(""),
});

const updateInquirySchema = z.object({
  status: z.enum(["new", "reviewing", "quote_sent", "confirmed", "archived"]).optional(),
  internalNotes: z.string().optional(),
});

router.post("/", async (req, res, next) => {
  try {
    const data = createInquirySchema.parse(req.body);
    const inquiry = await Inquiry.create(data);

    // Optional Resend email notification when RESEND_API_KEY is configured
    if (env.resendApiKey) {
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "KC Ceylon Tours <onboarding@resend.dev>",
          to: [env.conciergeNotifyEmail],
          subject: `New ${data.kind.replace("_", " ")} inquiry — ${data.fullName}`,
          html: `<p><strong>Guest:</strong> ${data.fullName} (${data.email})</p><p><strong>Duration:</strong> ${data.durationDays || "Flexible"} days</p><p><strong>Experiences:</strong> ${data.experiences.join(", ")}</p><p><strong>Notes:</strong> ${data.message}</p>`,
        }),
      }).catch((e) => console.warn("[Email] Resend alert failed:", e));
    }

    res.status(201).json({
      inquiry,
      message: "Thank you. Your dedicated Sri Lanka specialist will respond within 24 hours.",
    });
  } catch (err) {
    next(err);
  }
});

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {};
    if (typeof req.query.status === "string" && req.query.status && req.query.status !== "all") {
      filter.status = req.query.status;
    }
    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ inquiries });
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    const data = updateInquirySchema.parse(req.body);
    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!inquiry) {
      res.status(404).json({ error: "Inquiry not found" });
      return;
    }
    res.json({ inquiry });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
