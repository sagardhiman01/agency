import mysql from "mysql2/promise";
import { config, paths } from "../config.js";
import { readJson } from "../lib/json-store.js";

let poolPromise = null;
let lastConnectionError = null;
let hasAttemptedJsonMigration = false;
let lastAttemptAt = 0;

const reconnectDelayMs = 30 * 1000;

function escapeIdentifier(value) {
    return `\`${String(value).replace(/`/g, "``")}\``;
}

function hasMySqlConfig() {
    return Boolean(config.mysqlHost && config.mysqlUser && config.mysqlDatabase);
}

async function syncJsonLeadsIfNeeded(pool) {
    if (hasAttemptedJsonMigration) {
        return;
    }

    hasAttemptedJsonMigration = true;

    const [rows] = await pool.query(
        `SELECT COUNT(*) AS total FROM ${escapeIdentifier(config.mysqlTableLeads)}`
    );

    if (rows[0]?.total > 0) {
        return;
    }

    const jsonLeads = await readJson(paths.leadStorePath, []);

    if (!Array.isArray(jsonLeads) || jsonLeads.length === 0) {
        return;
    }

    const sql = `
    INSERT INTO ${escapeIdentifier(config.mysqlTableLeads)}
      (id, name, email, service, project, status, received_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

    for (const lead of jsonLeads) {
        await pool.execute(sql, [
            lead.id,
            lead.name,
            lead.email,
            lead.service,
            lead.project,
            lead.status || "new",
            new Date(lead.receivedAt)
        ]);
    }
}

async function initializePool() {
    const adminPool = mysql.createPool({
        host: config.mysqlHost,
        port: config.mysqlPort,
        user: config.mysqlUser,
        password: config.mysqlPassword,
        waitForConnections: true,
        connectionLimit: 5
    });

    await adminPool.query(
        `CREATE DATABASE IF NOT EXISTS ${escapeIdentifier(config.mysqlDatabase)} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await adminPool.end();

    const pool = mysql.createPool({
        host: config.mysqlHost,
        port: config.mysqlPort,
        user: config.mysqlUser,
        password: config.mysqlPassword,
        database: config.mysqlDatabase,
        waitForConnections: true,
        connectionLimit: 10,
        timezone: "Z"
    });

    await pool.query(`
    CREATE TABLE IF NOT EXISTS ${escapeIdentifier(config.mysqlTableLeads)} (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      service VARCHAR(255) NOT NULL,
      project TEXT NOT NULL,
      status VARCHAR(32) NOT NULL DEFAULT 'new',
      received_at DATETIME NOT NULL
    )
  `);

    await syncJsonLeadsIfNeeded(pool);
    lastConnectionError = null;

    return pool;
}

export async function getMySqlPool() {
    if (!hasMySqlConfig()) {
        return null;
    }

    const now = Date.now();

    if (!poolPromise && now - lastAttemptAt >= reconnectDelayMs) {
        lastAttemptAt = now;
        poolPromise = initializePool().catch((error) => {
            lastConnectionError = error;
            poolPromise = null;
            console.error("MySQL connection unavailable, falling back to JSON storage:", error.message);
            return null;
        });
    }

    return poolPromise;
}

export async function getMySqlStatus() {
    const pool = await getMySqlPool();

    return {
        configured: hasMySqlConfig(),
        connected: Boolean(pool),
        database: config.mysqlDatabase,
        table: config.mysqlTableLeads,
        error: lastConnectionError?.message || null
    };
}
