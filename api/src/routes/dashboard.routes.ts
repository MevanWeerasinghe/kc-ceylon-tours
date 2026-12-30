import { Router } from "express";
import { Tour } from "../models/Tour";
import { Destination } from "../models/Destination";
import { Activity } from "../models/Activity";
import { Inquiry } from "../models/Inquiry";
import { MediaAsset } from "../models/MediaAsset";
import { Testimonial } from "../models/Testimonial";
import { requireAuth } from "../middleware/auth";
import { getStorageStatus } from "../services/storage";
import { env } from "../config/env";

const router = Router();

router.get("/", requireAuth, async (_req, res, next) => {
  try {
    const [
      roundToursCount,
      dayToursCount,
      destinationsCount,
      activitiesCount,
      inquiriesCount,
      newInquiriesCount,
      photosCount,
      videosCount,
      testimonialsCount,
      recentTours,
      recentInquiries,
    ] = await Promise.all([
      Tour.countDocuments({ type: "round" }),
      Tour.countDocuments({ type: "day" }),
      Destination.countDocuments(),
      Activity.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "new" }),
      MediaAsset.countDocuments({ mediaType: "image" }),
      MediaAsset.countDocuments({ mediaType: "video" }),
      Testimonial.countDocuments(),
      Tour.find().sort({ updatedAt: -1 }).limit(8).lean(),
      Inquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
    ]);

    res.json({
      kpis: {
        totalTours: roundToursCount + dayToursCount,
        roundToursCount,
        dayToursCount,
        destinationsCount,
        activitiesCount,
        inquiriesCount,
        newInquiriesCount,
        totalMedia: photosCount + videosCount,
        photosCount,
        videosCount,
        testimonialsCount,
      },
      recentTours,
      recentInquiries,
      system: {
        databaseMode: env.mongodbUri ? "MongoDB Atlas" : "Local Dev MongoDB",
        storage: getStorageStatus(),
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
