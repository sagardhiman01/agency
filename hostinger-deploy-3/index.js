import { createApp } from "./app.js";

try {
    const { app, config } = createApp();

    app.listen(config.port, "0.0.0.0", () => {
        console.log(`MAC server listening on http://0.0.0.0:${config.port}`);
        console.log(`Environment: ${config.nodeEnv}`);
        console.log(`Started at: ${new Date().toISOString()}`);
    });
} catch (error) {
    console.error("FATAL: Failed to start server:", error);
    process.exit(1);
}

process.on("uncaughtException", (error) => {
    console.error("Uncaught Exception:", error);
});

process.on("unhandledRejection", (reason) => {
    console.error("Unhandled Rejection:", reason);
});
