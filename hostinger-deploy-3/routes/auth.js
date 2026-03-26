import express from "express";
import {
    buildPublicAdmin,
    clearSessionCookie,
    readSession,
    setSessionCookie,
    signSession,
    verifyAdminCredentials
} from "../lib/auth.js";
import { findClientAccount, toPublicClient } from "../lib/client-accounts.js";
import { verifyPassword } from "../lib/passwords.js";

export function createAuthRouter({ config }) {
    const router = express.Router();

    router.post("/admin/login", async (request, response) => {
        const username = String(request.body?.username || "").trim();
        const password = String(request.body?.password || "");

        if (!verifyAdminCredentials(config, username, password)) {
            return response.status(401).json({
                message: "Invalid admin credentials."
            });
        }

        const user = buildPublicAdmin(config);
        const token = signSession(config, user);
        setSessionCookie(response, config, token);

        return response.json({
            authenticated: true,
            role: "admin",
            user
        });
    });

    router.post("/client/login", async (request, response) => {
        const username = String(request.body?.username || "").trim();
        const password = String(request.body?.password || "");

        const account = await findClientAccount(username);

        if (!account || !verifyPassword(password, account.passwordHash)) {
            return response.status(401).json({
                message: "Invalid client credentials."
            });
        }

        const user = toPublicClient(account);
        const token = signSession(config, {
            role: "client",
            clientId: account.id,
            username: account.username,
            companyName: account.companyName,
            contactName: account.contactName,
            email: account.email
        });

        setSessionCookie(response, config, token);

        return response.json({
            authenticated: true,
            role: "client",
            user
        });
    });

    router.get("/session", async (request, response) => {
        const session = readSession(request, config);

        if (!session) {
            return response.json({
                authenticated: false
            });
        }

        if (session.role === "admin") {
            return response.json({
                authenticated: true,
                role: "admin",
                user: buildPublicAdmin(config)
            });
        }

        if (session.role === "client") {
            return response.json({
                authenticated: true,
                role: "client",
                user: {
                    id: session.clientId,
                    username: session.username,
                    companyName: session.companyName,
                    contactName: session.contactName,
                    email: session.email
                }
            });
        }

        return response.json({
            authenticated: false
        });
    });

    router.post("/logout", (request, response) => {
        clearSessionCookie(response, config);
        response.json({ ok: true });
    });

    return router;
}
