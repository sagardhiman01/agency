import jwt from "jsonwebtoken";
import { compareSecret } from "./passwords.js";

export function buildPublicAdmin(config) {
    return {
        role: "admin",
        username: config.adminUsername,
        name: "MAC Admin"
    };
}

export function signSession(config, payload) {
    return jwt.sign(payload, config.authJwtSecret, {
        expiresIn: `${config.authSessionDays}d`
    });
}

export function setSessionCookie(response, config, token) {
    response.cookie(config.authCookieName, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: config.nodeEnv === "production",
        maxAge: config.authSessionDays * 24 * 60 * 60 * 1000,
        path: "/"
    });
}

export function clearSessionCookie(response, config) {
    response.clearCookie(config.authCookieName, {
        httpOnly: true,
        sameSite: "lax",
        secure: config.nodeEnv === "production",
        path: "/"
    });
}

export function readSession(request, config) {
    const token = request.cookies?.[config.authCookieName];

    if (!token) {
        return null;
    }

    try {
        return jwt.verify(token, config.authJwtSecret);
    } catch (_error) {
        return null;
    }
}

export function requireRole(config, role) {
    return function roleGuard(request, response, next) {
        const session = readSession(request, config);

        if (!session) {
            return response.status(401).json({
                message: "Authentication required."
            });
        }

        if (session.role !== role) {
            return response.status(403).json({
                message: "Access denied."
            });
        }

        request.auth = session;
        return next();
    };
}

export function verifyAdminCredentials(config, username, password) {
    if (!config.adminUsername || !config.adminPassword) {
        return false;
    }

    return (
        compareSecret(username, config.adminUsername) &&
        compareSecret(password, config.adminPassword)
    );
}
