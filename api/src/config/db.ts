import mongoose from "mongoose";
import { env } from "./env";

let memoryServerInstance: { stop: () => Promise<boolean> } | null = null;

export async function connectDatabase(): Promise<{ mode: "atlas" | "memory" }> {
  if (mongoose.connection.readyState === 1) {
    return { mode: env.mongodbUri ? "atlas" : "memory" };
  }

  if (env.mongodbUri) {
    await mongoose.connect(env.mongodbUri);
    console.log("[DB] Connected to MongoDB Atlas / External URI");
    return { mode: "atlas" };
  }

  // Dev convenience: spin up an embedded MongoDB server automatically when MONGODB_URI is not yet set
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const mongod = await MongoMemoryServer.create();
  memoryServerInstance = mongod;
  const uri = mongod.getUri("kc_ceylon_tours");
  await mongoose.connect(uri);
  console.log("[DB] Connected to embedded development MongoDB (set MONGODB_URI in api/.env for Atlas)");
  return { mode: "memory" };
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  if (memoryServerInstance) {
    await memoryServerInstance.stop();
    memoryServerInstance = null;
  }
}
