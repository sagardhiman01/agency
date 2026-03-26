import express from "express";
import { createLead, getLeadStorageMode } from "../lib/leads.js";
import { notifyLead } from "../lib/notifier.js";
import { createRateLimit } from "../lib/rate-limit.js";
import { getSiteContent } from "../lib/site-content.js";
import { getSystemStatus } from "../lib/system-status.js";
import { validateLeadInput } from "../lib/validation.js";

export function createPublicRouter({ config }) {
    const router = express.Router();
    const contactRateLimit = createRateLimit({
        windowMs: config.contactRateLimitWindowMs,
        maxRequests: config.contactRateLimitMax
    });

    router.get("/health", async (_request, response, next) => {
        try {
            const storage = await getLeadStorageMode();

            response.json({
                ok: true,
                service: "mac-server",
                ...(await getSystemStatus(config, storage))
            });
        } catch (error) {
            next(error);
        }
    });

    router.get("/site-content", async (_request, response, next) => {
        try {
            const content = await getSiteContent();
            response.json(content);
        } catch (error) {
            next(error);
        }
    });

    router.post("/contact", contactRateLimit, async (request, response, next) => {
        try {
            const content = await getSiteContent();
            const validation = validateLeadInput(
                request.body,
                content.services.map((service) => service.name)
            );

            if (!validation.ok) {
                return response.status(400).json({
                    message: validation.message
                });
            }

            const lead = await createLead(validation.value);
            const channels = await notifyLead(config, lead);

            console.log("New MAC contact brief:", lead);

            return response.status(201).json({
                message: `Brief received. Delivery: ${channels.join(", ")}.`,
                channels,
                leadId: lead.id
            });
        } catch (error) {
            return next(error);
        }
    });

    return router;
}
