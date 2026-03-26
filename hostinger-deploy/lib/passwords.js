import crypto from "node:crypto";

export function compareSecret(left, right) {
    const leftBuffer = Buffer.from(String(left || ""), "utf8");
    const rightBuffer = Buffer.from(String(right || ""), "utf8");

    if (leftBuffer.length !== rightBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

export function verifyPassword(password, storedHash) {
    const [salt, expectedHash] = String(storedHash || "").split(":");

    if (!salt || !expectedHash) {
        return false;
    }

    const derivedKey = crypto.scryptSync(String(password || ""), salt, 64).toString("hex");
    return compareSecret(derivedKey, expectedHash);
}
