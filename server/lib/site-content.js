import { paths } from "../config.js";
import { ensureJsonFile, readJson, writeJson } from "./json-store.js";

const defaultContent = {
  brand: {
    name: "MAC",
    tagline: "Creative production, AI video, and automation systems.",
    logo: "/logo.png",
    heroImage: "/hero-banner.jpg",
    preloaderText: "MAC"
  },
  socialLinks: [
    {
      label: "IG",
      title: "Instagram",
      url: "https://www.instagram.com/mac_studio_hub?igsh=MXdqeTBkN3UzN2Vz"
    },
    {
      label: "FB",
      title: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61581111869713"
    },
    {
      label: "IN",
      title: "LinkedIn",
      url: "https://linkedin.com"
    },
    {
      label: "G",
      title: "Google",
      url: "https://share.google/EYrh1fEUe5e1L5hMx"
    }
  ],
  stats: [
    { value: "72h", label: "rapid ad cutdowns and social edits" },
    { value: "360", label: "shoot to post-production campaign pipeline" },
    { value: "AI+", label: "automation systems built around your content ops" }
  ],
  services: [
    {
      icon: "✂️",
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
      icon: "🎥",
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
      icon: "🤖",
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
      icon: "⚙️",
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
      videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      thumb: ""
    },
    {
      title: "Product Launch Film",
      format: "Campaign Edit",
      duration: "00:36",
      description:
        "Hero visual sequence that mixes product footage, motion graphics, and launch messaging into one sellable asset.",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      thumb: ""
    },
    {
      title: "AI Explainer Loop",
      format: "Synthetic Media",
      duration: "00:19",
      description:
        "AI-assisted storyboards and generative visuals packaged into a short proof-of-concept reel.",
      videoUrl: "https://www.w3schools.com/html/movie.mp4",
      thumb: ""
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
  ],
  about: {
    founderName: "Mayank Kumar Dhiman",
    founderRole: "Founder & CEO",
    founderImage: "/mayank.jpg",
    experienceYears: "16+",
    certificates: "25+",
    trophies: "15+",
    bio: [
      "With over 16 years of diverse industry experience, Mayank Kumar Dhiman has been a trailblazer in both engineering and sales leadership. From Nokia to Google, from Sony to Samsung - his journey reflects relentless excellence and innovation.",
      "Currently leading as a top performer in digital marketing, Mayank has consistently ranked as a Pan-India leader, showcasing his prowess in digital strategy and execution. To date, he has been honored with 25 certificates and 15 trophies - a testament to his excellence and dedication across industries."
    ]
  },
  experience: [
    {
      company: "Nokia",
      role: "Engineer",
      desc: "Began his career honing technical expertise, laying the foundation for future success."
    },
    {
      company: "Sony",
      role: "Team Leader",
      desc: "Transitioning to leadership, guiding teams to exceptional performance and growth."
    },
    {
      company: "LG",
      role: "Team Leader",
      desc: "Excelled in team management and strategy, driving market results."
    },
    {
      company: "Samsung",
      role: "Team Leader",
      desc: "Driving excellence and innovation at one of the world's top brands."
    },
    {
      company: "OPPO",
      role: "Team Leader, Uttarakhand",
      desc: "Top performer in Uttarakhand and Pan-India over a 5-year tenure."
    },
    {
      company: "Google",
      role: "TSM, 2020-2022",
      desc: "Team Manager contributing significantly over 2 years at Google."
    },
    {
      company: "Gonukkad",
      role: "Digital Marketing (3.5 Years)",
      desc: "Pan-India leader in digital marketing, showcasing prowess in strategy and execution."
    }
  ],
  equipment: [
    {
      name: "CapCut",
      logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='42' fill='none' stroke='%23D4AF37' stroke-width='3'/%3E%3Cpolygon points='38,28 38,72 74,50' fill='%23D4AF37'/%3E%3Cline x1='55' y1='25' x2='55' y2='75' stroke='%23D4AF37' stroke-width='3'/%3E%3C/svg%3E"
    },
    {
      name: "DaVinci Resolve",
      logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='42' fill='none' stroke='%23D4AF37' stroke-width='3'/%3E%3Cpath d='M30,35 Q50,20 70,35 Q80,50 70,65 Q50,80 30,65 Q20,50 30,35Z' fill='none' stroke='white' stroke-width='3'/%3E%3Ccircle cx='50' cy='50' r='8' fill='white'/%3E%3C/svg%3E"
    },
    {
      name: "Adobe Lightroom",
      logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='8' y='8' width='84' height='84' rx='16' fill='%2331A8FF' /%3E%3Ctext x='22' y='68' fill='white' font-family='Arial,sans-serif' font-size='42' font-weight='bold'%3ELr%3C/text%3E%3C/svg%3E"
    },
    {
      name: "Premiere Pro",
      logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='8' y='8' width='84' height='84' rx='16' fill='%239999FF' /%3E%3Ctext x='22' y='68' fill='white' font-family='Arial,sans-serif' font-size='42' font-weight='bold'%3EPr%3C/text%3E%3C/svg%3E"
    }
  ],
  gallery: [
    "/work-1.jpg",
    "/work-2.jpg",
    "/work-3.jpg",
    "/work-4.jpg",
    "/work-7.jpg",
    "/work-6.jpg"
  ],
  contact: {
    heading: "Let's Create Something Extraordinary",
    description:
      "Whether you need a brand-new social media presence, a cinematic video shoot, or a complete digital marketing strategy - we're here to deliver excellence.",
    address: "Roorkee, Uttarakhand, India",
    phone: "+91 90582 00532",
    whatsapp: "919058200532",
    whatsappMessage:
      "Hi MAC Studio Hub! I'm interested in your digital marketing and video production services. Can we discuss a project?",
    email: "macstudiohub@gmail.com",
    hours: "09:00 AM - 10:30 PM"
  },
  marquee: [
    "Meta Ads",
    "Google Ads",
    "Social Media",
    "Website Development",
    "Cinematic Shoots",
    "Lead Generation",
    "Podcast Production",
    "Graphics Design"
  ],
  footer: {
    description:
      "Premium digital marketing, social media management, cinematic video production, and growth strategies for businesses across India.",
    ctaText: "Contact\nUs",
    copyright:
      "© 2026 MAC Studio Hub. All Rights Reserved. | Designed by Mayank Kumar Dhiman"
  }
};

function mergeContent(defaults, stored) {
  if (Array.isArray(defaults)) {
    return Array.isArray(stored) ? stored : defaults;
  }

  if (defaults && typeof defaults === "object") {
    const merged = { ...defaults };

    if (stored && typeof stored === "object") {
      Object.entries(stored).forEach(([key, value]) => {
        if (key in defaults) {
          merged[key] = mergeContent(defaults[key], value);
        } else {
          merged[key] = value;
        }
      });
    }

    return merged;
  }

  return stored ?? defaults;
}

function normalizeServices(services = []) {
  return services.map((service) => {
    const description = service.description || service.desc || service.title || "";
    return {
      ...service,
      icon: service.icon || service.emoji || "★",
      description
    };
  });
}

function normalizePortfolio(items = []) {
  return items.map((item) => ({
    ...item,
    title: item.title || item.name || "",
    format: item.format || item.category || "",
    description: item.description || item.desc || "",
    videoUrl: item.videoUrl || item.reel || "",
    thumb: item.thumb || ""
  }));
}

function normalizeContent(content) {
  const merged = mergeContent(defaultContent, content);

  merged.brand = {
    ...merged.brand,
    preloaderText: merged.brand?.preloaderText || merged.brand?.name || "MAC"
  };

  merged.services = normalizeServices(merged.services || []);
  merged.portfolio = normalizePortfolio(merged.portfolio || []);

  if (!Array.isArray(merged.socialLinks)) {
    merged.socialLinks = [];
  }

  if (!Array.isArray(merged.marquee)) {
    merged.marquee = [];
  }

  if (!Array.isArray(merged.gallery)) {
    merged.gallery = [];
  }

  if (!Array.isArray(merged.experience)) {
    merged.experience = [];
  }

  if (!Array.isArray(merged.equipment)) {
    merged.equipment = [];
  }

  if (!merged.contact) {
    merged.contact = { ...defaultContent.contact };
  }

  if (!merged.footer) {
    merged.footer = { ...defaultContent.footer };
  }

  return merged;
}

export async function getSiteContent() {
  await ensureJsonFile(paths.siteContentPath, defaultContent);
  const stored = await readJson(paths.siteContentPath, defaultContent);
  return normalizeContent(stored);
}

export async function updateSiteContent(content) {
  const normalized = normalizeContent(content || {});
  await writeJson(paths.siteContentPath, normalized);
  return normalized;
}
