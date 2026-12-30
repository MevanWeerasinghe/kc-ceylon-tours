import { Router } from "express";
import { SiteContent } from "../models/SiteContent";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const existing = await SiteContent.findOne({ key: "main" }).lean();
    if (existing) {
      res.json({ site: existing });
      return;
    }
    const created = await SiteContent.create({ key: "main" });
    res.json({ site: created.toObject() });
  } catch (err) {
    next(err);
  }
});

router.put("/", requireAuth, async (req, res, next) => {
  try {
    const site = await SiteContent.findOneAndUpdate({ key: "main" }, req.body, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    res.json({ site });
  } catch (err) {
    next(err);
  }
});

export default router;
