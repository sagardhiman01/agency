// Hostinger Passenger Entry Point
// Passenger requires a specific way to start Node apps, especially with ES Modules.
import { createApp } from "./app.js";

console.log("Starting MAC Agency via Hostinger server.js Entry Point...");
console.log("Current directory:", process.cwd());
console.log("Node version:", process.version);

try {
    const { app, config } = createApp();
    
    // Passenger often ignores the port we set and provides its own via process.env.PORT
    const port = process.env.PORT || config.port || 3000;

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
        console.log(`Environment: ${config.nodeEnv}`);
    });
} catch (error) {
    console.error("FATAL: Failed to start server:", error);
}

process.on("uncaughtException", (error) => {
    console.error("Uncaught Exception:", error);
});

process.on("unhandledRejection", (reason) => {
    console.error("Unhandled Rejection:", reason);
});
