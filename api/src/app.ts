import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import path from "path";
import { env } from "./config/env";
import authRoutes from "./routes/auth.routes";
import toursRoutes from "./routes/tours.routes";
import destinationsRoutes from "./routes/destinations.routes";
import activitiesRoutes from "./routes/activities.routes";
import testimonialsRoutes from "./routes/testimonials.routes";
import inquiriesRoutes from "./routes/inquiries.routes";
import mediaRoutes from "./routes/media.routes";
import siteRoutes from "./routes/site.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import { errorHandler } from "./middleware/errorHandler";

export function createApp() {
  const app = express();

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );
  app.use(
    cors({
      origin: [env.frontendUrl, "http://localhost:3000", "http://127.0.0.1:3000"],
      credentials: true,
    })
  );
  app.use(morgan("dev"));
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // Serve locally uploaded files when STORAGE_PROVIDER=local
  app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "kc-ceylon-tours-api", timestamp: new Date().toISOString() });
  });

  app.use("/api/auth", authLimiter, authRoutes);
  app.use("/api/tours", toursRoutes);
  app.use("/api/destinations", destinationsRoutes);
  app.use("/api/activities", activitiesRoutes);
  app.use("/api/testimonials", testimonialsRoutes);
  app.use("/api/inquiries", inquiriesRoutes);
  app.use("/api/media", mediaRoutes);
  app.use("/api/site", siteRoutes);
  app.use("/api/dashboard", dashboardRoutes);

  app.use(errorHandler);

  return app;
}
