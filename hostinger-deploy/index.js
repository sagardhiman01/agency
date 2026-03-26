import { createApp } from "./app.js";

const { app, config } = createApp();

app.listen(config.port, () => {
    console.log(`MAC server listening on http://localhost:${config.port}`);
});
