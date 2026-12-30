import { createApp } from "./app";
import { connectDatabase } from "./config/db";
import { env } from "./config/env";
import { ensureSeedData } from "./seed/seedData";

async function bootstrap() {
  await connectDatabase();
  await ensureSeedData();

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[API] KC Ceylon Tours API running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error("[API] Fatal startup error:", err);
  process.exit(1);
});
