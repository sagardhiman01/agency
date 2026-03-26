import express from "express";
import multer from "multer";
import path from "node:path";
import { requireRole } from "../lib/auth.js";

import { buildLeadSummary, getLeadStorageMode, listLeads } from "../lib/leads.js";
import { getSystemStatus } from "../lib/system-status.js";
import { getSiteContent, updateSiteContent } from "../lib/site-content.js";

export function createAdminRouter({ config, paths }) {
  const router = express.Router();

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, paths.uploadsPath);
    },
    filename: (_req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    }
  });

  const upload = multer({ 
    storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
  });


  router.use(requireRole(config, "admin"));

  router.get("/leads", async (_request, response, next) => {
    try {
      const leads = await listLeads();
      response.json({
        items: leads,
        total: leads.length
      });
    } catch (error) {
      next(error);
    }
  });

  router.get("/summary", async (_request, response, next) => {
    try {
      const leads = await listLeads();
      response.json(buildLeadSummary(leads));
    } catch (error) {
      next(error);
    }
  });

  router.get("/system-status", async (_request, response, next) => {
    try {
      const storage = await getLeadStorageMode();
      response.json(await getSystemStatus(config, storage));
    } catch (error) {
      next(error);
    }
  });
  
  router.get("/content", async (_request, response, next) => {
    try {
      const content = await getSiteContent();
      response.json(content);
    } catch (error) {
      next(error);
    }
  });

  router.post("/content", async (request, response, next) => {
    try {
      const content = await updateSiteContent(request.body);
      response.json(content);
    } catch (error) {
      next(error);
    }
  });

  router.post("/upload", upload.single("file"), (request, response) => {
    if (!request.file) {
      return response.status(400).json({ message: "No file uploaded." });
    }

    const url = `${paths.uploadsUrl}/${request.file.filename}`;
    response.json({ url });
  });


  return router;
}
