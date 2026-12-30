import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { v2 as cloudinary } from "cloudinary";
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { env } from "../config/env";

export interface UploadedFileResult {
  url: string;
  posterUrl?: string;
  provider: "local" | "cloudinary" | "r2";
  providerPublicId: string;
  mediaType: "image" | "video";
}

function getActiveProvider(): "local" | "cloudinary" | "r2" {
  if (
    env.storageProvider === "cloudinary" &&
    env.cloudinary.cloudName &&
    env.cloudinary.apiKey &&
    env.cloudinary.apiSecret
  ) {
    return "cloudinary";
  }
  if (
    env.storageProvider === "r2" &&
    env.r2.accountId &&
    env.r2.accessKeyId &&
    env.r2.secretAccessKey &&
    env.r2.publicBaseUrl
  ) {
    return "r2";
  }
  return "local";
}

export async function uploadMediaBuffer(
  file: Express.Multer.File,
  folder = "general"
): Promise<UploadedFileResult> {
  const isVideo = file.mimetype.startsWith("video/");
  const mediaType: "image" | "video" = isVideo ? "video" : "image";
  const provider = getActiveProvider();
  const safeBase = file.originalname
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .slice(0, 48);
  const ext = path.extname(file.originalname) || (isVideo ? ".mp4" : ".jpg");
  const uid = crypto.randomBytes(5).toString("hex");
  const uniqueName = `${safeBase || "asset"}-${uid}${ext}`;

  if (provider === "cloudinary") {
    cloudinary.config({
      cloud_name: env.cloudinary.cloudName,
      api_key: env.cloudinary.apiKey,
      api_secret: env.cloudinary.apiSecret,
    });

    const uploadResult = await new Promise<{
      secure_url: string;
      public_id: string;
    }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `kc-ceylon-tours/${folder}`,
          resource_type: isVideo ? "video" : "image",
          public_id: `${safeBase}-${uid}`,
        },
        (err, result) => {
          if (err || !result) return reject(err || new Error("Cloudinary upload failed"));
          resolve({ secure_url: result.secure_url, public_id: result.public_id });
        }
      );
      stream.end(file.buffer);
    });

    const posterUrl = isVideo
      ? cloudinary.url(uploadResult.public_id, {
          resource_type: "video",
          format: "jpg",
          transformation: [{ width: 960, crop: "scale" }],
        })
      : undefined;

    return {
      url: uploadResult.secure_url,
      posterUrl,
      provider: "cloudinary",
      providerPublicId: uploadResult.public_id,
      mediaType,
    };
  }

  if (provider === "r2") {
    const s3 = new S3Client({
      region: "auto",
      endpoint: `https://${env.r2.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: env.r2.accessKeyId,
        secretAccessKey: env.r2.secretAccessKey,
      },
    });
    const key = `${folder}/${uniqueName}`;
    await s3.send(
      new PutObjectCommand({
        Bucket: env.r2.bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      })
    );
    const base = env.r2.publicBaseUrl.replace(/\/+$/, "");
    return {
      url: `${base}/${key}`,
      provider: "r2",
      providerPublicId: key,
      mediaType,
    };
  }

  // Local fallback storage (works immediately without cloud credentials)
  const uploadsDir = path.resolve(process.cwd(), "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const diskPath = path.join(uploadsDir, uniqueName);
  await fs.writeFile(diskPath, file.buffer);
  const publicBase = env.publicApiUrl.replace(/\/+$/, "");
  return {
    url: `${publicBase}/uploads/${uniqueName}`,
    provider: "local",
    providerPublicId: uniqueName,
    mediaType,
  };
}

export async function deleteMediaFromStorage(
  provider: "local" | "cloudinary" | "r2",
  providerPublicId?: string,
  mediaType: "image" | "video" = "image"
): Promise<void> {
  if (!providerPublicId) return;

  if (provider === "cloudinary" && env.cloudinary.cloudName) {
    cloudinary.config({
      cloud_name: env.cloudinary.cloudName,
      api_key: env.cloudinary.apiKey,
      api_secret: env.cloudinary.apiSecret,
    });
    await cloudinary.uploader.destroy(providerPublicId, {
      resource_type: mediaType === "video" ? "video" : "image",
    });
    return;
  }

  if (provider === "r2" && env.r2.accountId) {
    const s3 = new S3Client({
      region: "auto",
      endpoint: `https://${env.r2.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: env.r2.accessKeyId,
        secretAccessKey: env.r2.secretAccessKey,
      },
    });
    await s3.send(
      new DeleteObjectCommand({
        Bucket: env.r2.bucketName,
        Key: providerPublicId,
      })
    );
    return;
  }

  if (provider === "local") {
    const target = path.resolve(process.cwd(), "uploads", path.basename(providerPublicId));
    await fs.unlink(target).catch(() => {});
  }
}

export function getStorageStatus() {
  return {
    configuredProvider: env.storageProvider,
    activeProvider: getActiveProvider(),
    cloudinaryReady: Boolean(env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret),
    r2Ready: Boolean(env.r2.accountId && env.r2.accessKeyId && env.r2.secretAccessKey && env.r2.publicBaseUrl),
  };
}
