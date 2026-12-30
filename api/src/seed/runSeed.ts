import { connectDatabase, disconnectDatabase } from "../config/db";
import { ensureSeedData } from "./seedData";

async function main() {
  await connectDatabase();
  await ensureSeedData();
  console.log("[SEED] KC Ceylon Tours seed completed successfully.");
  await disconnectDatabase();
}

main().catch((err) => {
  console.error("[SEED] Error:", err);
  process.exit(1);
});
