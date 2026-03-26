// CommonJS wrapper for Hostinger Passenger compatibility
// This file serves as a fallback entry point
async function loadApp() {
    try {
        console.log("Starting MAC Agency server via CJS wrapper...");
        console.log("Node.js version:", process.version);
        console.log("CWD:", process.cwd());
        await import('./index.js');
    } catch (err) {
        console.error("Failed to load ES module:", err);
        console.error("Stack:", err.stack);
        process.exit(1);
    }
}
loadApp();
