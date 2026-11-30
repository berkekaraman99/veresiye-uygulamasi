import dotenv from "dotenv";
import path from "node:path";
import { startServer } from "./server";

dotenv.config({ quiet: true });

startServer({
  dataDir: process.env.DATA_DIR ?? path.resolve(process.cwd(), "data"),
  host: process.env.LISTEN_HOST ?? "127.0.0.1",
  port: Number(process.env.PORT ?? 3000),
})
  .then(({ port }) => console.log(`[server]: http://127.0.0.1:${port}`))
  .catch((err) => {
    console.error("Sunucu başlatılamadı:", err);
    process.exit(1);
  });
