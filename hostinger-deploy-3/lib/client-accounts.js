import { paths } from "../config.js";
import { ensureJsonFile, readJson } from "./json-store.js";

const defaultAccounts = [
    {
        id: "client-alnoor",
        username: "alnoor",
        companyName: "Alnoor Studio",
        contactName: "Hamza Khan",
        email: "hamza@alnoor.example",
        passwordHash:
            "06001cae3c0212e28069f502b49fa25d:ef1bd24f6af1845b903c2c9def02296877d69e67ab61aafa2764bd5b7247016d740347959765f356395ab25556c91e3efe52787436698413589e96e6ab2708ff"
    },
    {
        id: "client-nova",
        username: "nova",
        companyName: "Nova Skin Labs",
        contactName: "Areeba Malik",
        email: "areeba@nova.example",
        passwordHash:
            "2eee528f919abd37058879f6fd447a2a:f59ef6522850afe5cca51838880781a5a407fef805169484b3335b4c68527c8bea871144df46a3c0791d046bb714a5c7e4c7db5fb52f75eb16ca382a2ce3ced8"
    }
];

const accountsPath = `${paths.dataDir}/client-accounts.json`;

export async function listClientAccounts() {
    await ensureJsonFile(accountsPath, defaultAccounts);
    const accounts = await readJson(accountsPath, defaultAccounts);
    return Array.isArray(accounts) ? accounts : defaultAccounts;
}

export async function findClientAccount(username) {
    const accounts = await listClientAccounts();
    return (
        accounts.find(
            (account) =>
                account.username.toLowerCase() === String(username || "").trim().toLowerCase()
        ) || null
    );
}

export function toPublicClient(account) {
    return {
        id: account.id,
        username: account.username,
        companyName: account.companyName,
        contactName: account.contactName,
        email: account.email,
        role: "client"
    };
}
