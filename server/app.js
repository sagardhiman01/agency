import fs from "node:fs";
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import { config, paths } from "./config.js";
import { createAdminRouter } from "./routes/admin.js";
import { createAuthRouter } from "./routes/auth.js";
import { createPortalRouter } from "./routes/portal.js";
import { createPublicRouter } from "./routes/public.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: true, credentials: true }));
  app.use(cookieParser());
  app.use(express.json({ limit: "1mb" }));

  app.use("/api/auth", createAuthRouter({ config, paths }));
  app.use("/api/portal", createPortalRouter({ config, paths }));
  app.use("/api", createPublicRouter({ config, paths }));
  app.use("/api/admin", createAdminRouter({ config, paths }));
  
  // Serve user uploads
  if (!fs.existsSync(paths.uploadsPath)) {
    fs.mkdirSync(paths.uploadsPath, { recursive: true });
  }
  app.use(paths.uploadsUrl, express.static(paths.uploadsPath));

  if (fs.existsSync(paths.clientDistPath)) {
    app.use(express.static(paths.clientDistPath));

    app.get("*", (request, response, next) => {
      if (request.path.startsWith("/api")) {
        return next();
      }

      return response.sendFile("index.html", { root: paths.clientDistPath });
    });
  }

  app.use((error, _request, response, _next) => {
    console.error("Unhandled server error:", error);
    response.status(500).json({
      message: "Internal server error."
    });
  });

  return { app, config, paths };
}
