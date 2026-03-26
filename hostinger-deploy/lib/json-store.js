import { promises as fs } from "node:fs";
import path from "node:path";

export async function ensureJsonFile(filePath, fallbackValue) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    try {
        await fs.access(filePath);
    } catch (error) {
        if (error.code !== "ENOENT") {
            throw error;
        }

        await fs.writeFile(filePath, JSON.stringify(fallbackValue, null, 2));
    }
}

export async function readJson(filePath, fallbackValue) {
    try {
        const raw = await fs.readFile(filePath, "utf8");
        return JSON.parse(raw);
    } catch (error) {
        if (error.code === "ENOENT") {
            return fallbackValue;
        }

        throw error;
    }
}

export async function writeJson(filePath, value) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(value, null, 2));
}
