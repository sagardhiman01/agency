import express from "express";
import { requireRole } from "../lib/auth.js";
import { findClientAccount, toPublicClient } from "../lib/client-accounts.js";
import { listProjectsForClient } from "../lib/client-projects.js";

export function createPortalRouter({ config }) {
    const router = express.Router();

    router.use(requireRole(config, "client"));

    router.get("/me", async (request, response, next) => {
        try {
            const account = await findClientAccount(request.auth.username);

            if (!account) {
                return response.status(404).json({
                    message: "Client account not found."
                });
            }

            return response.json({
                user: toPublicClient(account)
            });
        } catch (error) {
            return next(error);
        }
    });

    router.get("/projects", async (request, response, next) => {
        try {
            const projects = await listProjectsForClient(request.auth.clientId);

            return response.json({
                items: projects
            });
        } catch (error) {
            return next(error);
        }
    });

    return router;
}
