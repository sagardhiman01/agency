async function loadApp() {
    try {
        await import('./index.js');
    } catch (err) {
        console.error("Failed to load ES module:", err);
    }
}
loadApp();
