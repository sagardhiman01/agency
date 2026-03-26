import { paths } from "../config.js";
import { ensureJsonFile, readJson } from "./json-store.js";

const defaultProjects = [
    {
        id: "project-alnoor-launch",
        clientId: "client-alnoor",
        name: "Founder Launch Sprint",
        status: "In Production",
        progress: 72,
        dueDate: "2026-03-18",
        deliverables: [
            "Hero launch film",
            "6 short-form ad edits",
            "2 AI explainer cuts"
        ],
        updates: [
            "Shot selection locked and color pass started.",
            "Short-form hooks approved by client.",
            "AI explainer voiceover queued for final render."
        ]
    },
    {
        id: "project-alnoor-automation",
        clientId: "client-alnoor",
        name: "Lead Flow Automation",
        status: "Review",
        progress: 88,
        dueDate: "2026-03-10",
        deliverables: [
            "Lead intake workflow",
            "Approval notification logic",
            "CRM sync webhook"
        ],
        updates: [
            "Webhook tested against staging CRM.",
            "Client review notes received.",
            "Final deployment checklist pending."
        ]
    },
    {
        id: "project-nova-campaign",
        clientId: "client-nova",
        name: "Product Story Campaign",
        status: "Editing",
        progress: 54,
        dueDate: "2026-03-22",
        deliverables: [
            "Brand film",
            "3 UGC-style ads",
            "1 AI product explainer"
        ],
        updates: [
            "Interview assembly cut completed.",
            "Motion graphics references shared with team.",
            "UGC scripts awaiting approval."
        ]
    }
];

const projectsPath = `${paths.dataDir}/client-projects.json`;

export async function listClientProjects() {
    await ensureJsonFile(projectsPath, defaultProjects);
    const projects = await readJson(projectsPath, defaultProjects);
    return Array.isArray(projects) ? projects : defaultProjects;
}

export async function listProjectsForClient(clientId) {
    const projects = await listClientProjects();
    return projects.filter((project) => project.clientId === clientId);
}
