import { paths } from "../config.js";
import { ensureJsonFile, readJson } from "./json-store.js";

const defaultContent = {
    brand: {
        name: "MAC",
        tagline: "Creative production, AI video, and automation systems."
    },
    stats: [
        { value: "72h", label: "rapid ad cutdowns and social edits" },
        { value: "360", label: "shoot to post-production campaign pipeline" },
        { value: "AI+", label: "automation systems built around your content ops" }
    ],
    services: [
        {
            name: "Video Editing",
            tag: "Post Production",
            title: "Edits that feel like a launch, not just a timeline export.",
            description:
                "MAC builds retention-driven edits for ads, reels, podcasts, launch films, and personal brands with pacing, captions, sound design, and platform-native structure.",
            bullets: [
                "Performance ad creatives and short-form cutdowns",
                "Podcasts, interviews, and founder content repurposing",
                "Cinematic color, transitions, and finishing polish"
            ],
            chips: ["Hook design", "Retention pacing", "Sound texture"]
        },
        {
            name: "Video Shoots",
            tag: "Production",
            title: "Shoot days designed for scale, not one-off content chaos.",
            description:
                "From concept boards to final frames, we direct premium shoot experiences that generate enough footage to feed campaigns, launches, and social calendars.",
            bullets: [
                "Brand films, product shoots, and founder-led content days",
                "Shot planning optimized for multi-format deliverables",
                "Lighting, blocking, direction, and social-first framing"
            ],
            chips: ["Shot maps", "Creative direction", "Multi-cam capture"]
        },
        {
            name: "AI Videos",
            tag: "Synthetic Media",
            title: "AI-powered video systems for speed, scale, and experimentation.",
            description:
                "We create AI-assisted explainers, avatars, generative visuals, and hybrid production workflows so your team can ship content faster without flattening quality.",
            bullets: [
                "AI avatar videos and multilingual explainers",
                "Generative visual concepts and hybrid motion systems",
                "Rapid creative testing for offers, hooks, and campaign angles"
            ],
            chips: ["Avatar flows", "Generative scenes", "Scale-ready variants"]
        },
        {
            name: "AI Automation",
            tag: "Operations",
            title: "Automation that keeps content, leads, and approvals moving.",
            description:
                "We connect intake, scripting, approvals, delivery, lead routing, and follow-up into lean operational systems so creative teams stop drowning in repetitive work.",
            bullets: [
                "Lead capture, CRM routing, and project automation",
                "Content review loops, client approvals, and notifications",
                "Internal dashboards for production and campaign visibility"
            ],
            chips: ["CRM logic", "Approval flows", "Ops dashboards"]
        }
    ],
    showcases: [
        {
            title: "Launch Film Engine",
            metric: "+38%",
            label: "campaign engagement uplift",
            summary:
                "A founder-led launch asset system with hero film, six ad variants, vertical cutdowns, and AI-assisted hook testing."
        },
        {
            title: "Studio Content Sprint",
            metric: "1 Day",
            label: "shoot converted into 30+ deliverables",
            summary:
                "A multi-camera production plan designed to produce a month of premium short-form, testimonials, and reel content in one controlled session."
        },
        {
            title: "Automation Layer",
            metric: "3x",
            label: "faster content approval cycles",
            summary:
                "An approval system that routed scripts, edits, feedback, and final exports without the usual messaging and spreadsheet bottlenecks."
        }
    ],
    portfolio: [
        {
            title: "Founder Reel Sprint",
            format: "Vertical Ads",
            duration: "00:27",
            description:
                "Fast-cut personal brand reel system built for hooks, authority, and repeatable distribution.",
            videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        },
        {
            title: "Product Launch Film",
            format: "Campaign Edit",
            duration: "00:36",
            description:
                "Hero visual sequence that mixes product footage, motion graphics, and launch messaging into one sellable asset.",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            title: "AI Explainer Loop",
            format: "Synthetic Media",
            duration: "00:19",
            description:
                "AI-assisted storyboards and generative visuals packaged into a short proof-of-concept reel.",
            videoUrl: "https://www.w3schools.com/html/movie.mp4"
        }
    ],
    logos: [
        "Client Logo 01",
        "Client Logo 02",
        "Client Logo 03",
        "Client Logo 04",
        "Client Logo 05",
        "Client Logo 06"
    ],
    workflow: [
        "Concept architecture built around offers, audience, and platform intent.",
        "Shoot, edit, and AI assets planned as one connected output system.",
        "Delivery stack organized for campaigns, sales, and repeatable content ops."
    ],
    signals: [
        "Creative strategy",
        "Shoot direction",
        "Post-production systems",
        "AI content workflows",
        "Automation architecture"
    ]
};

export async function getSiteContent() {
    await ensureJsonFile(paths.siteContentPath, defaultContent);
    return readJson(paths.siteContentPath, defaultContent);
}
