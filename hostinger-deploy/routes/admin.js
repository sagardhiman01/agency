import express from "express";
import { requireRole } from "../lib/auth.js";
import { buildLeadSummary, getLeadStorageMode, listLeads } from "../lib/leads.js";
import { getSystemStatus } from "../lib/system-status.js";

export function createAdminRouter({ config }) {
    const router = express.Router();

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

    return router;
}
