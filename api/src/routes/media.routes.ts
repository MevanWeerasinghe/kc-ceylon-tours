import { Router } from "express";
import multer from "multer";
import { MediaAsset } from "../models/MediaAsset";
import { requireAuth } from "../middleware/auth";
import {
  uploadMediaBuffer,
  deleteMediaFromStorage,
  getStorageStatus,
} from "../services/storage";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB for HD videos
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image and video files are supported."));
    }
  },
});

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {};
    if (req.query.type === "image" || req.query.type === "video") {
      filter.mediaType = req.query.type;
    }
    const assets = await MediaAsset.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ assets, storage: getStorageStatus() });
  } catch (err) {
    next(err);
  }
});

router.post("/upload", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No file provided. Send multipart/form-data with field 'file'." });
      return;
    }
    const folder = (typeof req.body.folder === "string" && req.body.folder.trim()) || "general";
    const title =
      (typeof req.body.title === "string" && req.body.title.trim()) ||
      req.file.originalname.replace(/\.[^.]+$/, "");
    const rawTags = typeof req.body.tags === "string" ? req.body.tags : "";
    const tags = rawTags
      .split(",")
      .map((s: string) => s.trim().toLowerCase())
      .filter(Boolean);

    const uploaded = await uploadMediaBuffer(req.file, folder);

    const asset = await MediaAsset.create({
      title,
      fileName: req.file.originalname,
      mediaType: uploaded.mediaType,
      mimeType: req.file.mimetype,
      url: uploaded.url,
      posterUrl: uploaded.posterUrl || "",
      provider: uploaded.provider,
      providerPublicId: uploaded.providerPublicId,
      sizeBytes: req.file.size,
      folder,
      tags,
    });

    res.status(201).json({ asset });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const asset = await MediaAsset.findById(req.params.id);
    if (!asset) {
      res.status(404).json({ error: "Media asset not found" });
      return;
    }
    await deleteMediaFromStorage(asset.provider, asset.providerPublicId, asset.mediaType);
    await asset.deleteOne();
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
