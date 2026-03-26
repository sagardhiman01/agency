const buckets = new Map();

export function createRateLimit({ windowMs, maxRequests }) {
    return function rateLimit(request, response, next) {
        const ip = request.ip || request.socket?.remoteAddress || "unknown";
        const now = Date.now();
        const bucket = buckets.get(ip);

        if (!bucket || now - bucket.startedAt > windowMs) {
            buckets.set(ip, { count: 1, startedAt: now });
            return next();
        }

        if (bucket.count >= maxRequests) {
            return response.status(429).json({
                message: "Too many requests. Please try again later."
            });
        }

        bucket.count += 1;
        return next();
    };
}
