import express, { Express } from "express";
import cors, { CorsOptions } from "cors";

// ROUTES
import RootRoutes from "./routes/index";
import { AppError } from "./utils/app_error";
import { errorHandler } from "./middleware/error_handler";

export const createApp = (opts: { staticDir?: string } = {}): Express => {
  const app = express();

  // Port rastgele olabileceği için sadece "host adı" kontrol edilir (port yok sayılır).
  // ALLOWED_HOSTS içinde port yazıyorsa da (localhost:3000) çalışır.
  const allowedHostnames = new Set(
    (process.env.ALLOWED_HOSTS ?? "localhost,127.0.0.1,[::1]")
      .split(",")
      .map((h) => h.trim().replace(/:\d+$/, ""))
      .filter(Boolean),
  );

  // DNS rebinding koruması. Route'lardan ÖNCE olmalı, yoksa hiçbir şeyi korumaz.
  app.use((req, res, next) => {
    const hostname = (req.headers.host ?? "").replace(/:\d+$/, "");
    if (allowedHostnames.has(hostname)) next();
    else res.status(403).end();
  });

  const corsOptions: CorsOptions = {
    origin: (process.env.CORS_ORIGINS ?? "http://localhost:5173")
      .split(",")
      .map((o) => o.trim()),
    methods: "GET, POST, PUT, PATCH, DELETE",
    allowedHeaders: "Content-Type,Authorization",
    optionsSuccessStatus: 200,
  };

  app.use(cors(corsOptions));
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use("/api", RootRoutes);

  // Masaüstü sürümünde frontend de aynı sunucudan gelir (aynı origin: CORS gerekmez)
  if (opts.staticDir) app.use(express.static(opts.staticDir));

  app.use((req, res, next) => next(new AppError(404, "Kaynak bulunamadı")));
  app.use(errorHandler);

  return app;
};
