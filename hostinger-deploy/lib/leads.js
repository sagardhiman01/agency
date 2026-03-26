import crypto from "node:crypto";
import { paths } from "../config.js";
import { config } from "../config.js";
import { getMySqlPool } from "../db/mysql.js";
import { ensureJsonFile, readJson, writeJson } from "./json-store.js";

function leadTable() {
    return `\`${String(config.mysqlTableLeads).replace(/`/g, "``")}\``;
}

export async function listLeads() {
    const pool = await getMySqlPool();

    if (pool) {
        const [rows] = await pool.query(
            `
        SELECT id, name, email, service, project, status, received_at
        FROM ${leadTable()}
        ORDER BY received_at DESC
      `
        );

        return rows.map((row) => ({
            id: row.id,
            name: row.name,
            email: row.email,
            service: row.service,
            project: row.project,
            status: row.status,
            receivedAt:
                row.received_at instanceof Date
                    ? row.received_at.toISOString()
                    : new Date(row.received_at).toISOString()
        }));
    }

    await ensureJsonFile(paths.leadStorePath, []);
    const leads = await readJson(paths.leadStorePath, []);
    return Array.isArray(leads) ? leads : [];
}

export async function createLead(input) {
    const lead = {
        id: crypto.randomUUID(),
        ...input,
        receivedAt: new Date().toISOString(),
        status: "new"
    };

    const pool = await getMySqlPool();

    if (pool) {
        await pool.execute(
            `
        INSERT INTO ${leadTable()}
          (id, name, email, service, project, status, received_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
            [
                lead.id,
                lead.name,
                lead.email,
                lead.service,
                lead.project,
                lead.status,
                new Date(lead.receivedAt)
            ]
        );

        return lead;
    }

    const leads = await listLeads();
    leads.unshift(lead);
    await writeJson(paths.leadStorePath, leads);
    return lead;
}

export function buildLeadSummary(leads) {
    const serviceCounts = {};

    leads.forEach((lead) => {
        serviceCounts[lead.service] = (serviceCounts[lead.service] || 0) + 1;
    });

    return {
        total: leads.length,
        recent: leads.slice(0, 5),
        services: serviceCounts
    };
}

export async function getLeadStorageMode() {
    const pool = await getMySqlPool();
    return pool ? "mysql" : "json";
}
