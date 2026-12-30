import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  publicApiUrl: process.env.PUBLIC_API_URL || "http://localhost:5000",
  mongodbUri: (process.env.MONGODB_URI || "").trim(),
  jwtSecret:
    process.env.JWT_SECRET || "kc-ceylon-tours-dev-secret-change-in-production",
  adminEmail: process.env.ADMIN_EMAIL || "admin@kcceylontours.com",
  adminPassword: process.env.ADMIN_PASSWORD || "KCCeylon@2026",
  storageProvider: (process.env.STORAGE_PROVIDER || "local") as
    | "local"
    | "cloudinary"
    | "r2",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
  },
  r2: {
    accountId: process.env.R2_ACCOUNT_ID || "",
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
    bucketName: process.env.R2_BUCKET_NAME || "kc-ceylon-media",
    publicBaseUrl: process.env.R2_PUBLIC_BASE_URL || "",
  },
  resendApiKey: process.env.RESEND_API_KEY || "",
  conciergeNotifyEmail:
    process.env.CONCIERGE_NOTIFY_EMAIL || "concierge@kcceylontours.com",
};
