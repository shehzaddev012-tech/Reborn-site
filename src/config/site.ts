/**
 * Single source of truth for every URL, email and company detail on the site.
 *
 * Anything marked `TODO(owner)` is a placeholder. Placeholder values (empty
 * strings, empty arrays, or strings starting with "TODO") are hidden at build
 * time, so the site never shows unfinished content. Fill them in and rebuild.
 */

export type ProductStatus = "live" | "soon";

export type Product = {
  /** URL-safe id; also used for /products/<slug> when `hasPage` is true. */
  slug: string;
  name: string;
  status: ProductStatus;
  /** Short label shown on the status badge. */
  statusLabel: string;
  platforms: string;
  url: string;
  downloadUrl?: string;
  summary: string;
  /** Whether a /products/<slug> summary page exists. */
  hasPage?: boolean;
  /** Set to false to hide a card without deleting it. */
  visible?: boolean;
};

export type RoadmapItem = {
  title: string;
  status: ProductStatus | "planned";
  statusLabel: string;
  description: string;
  href?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
};

export const site = {
  company: "Reborn",
  url: "https://reborn.trademint.online",

  // TODO(owner): a short public tagline. Hidden while it starts with "TODO" or is empty.
  tagline: "TODO(owner)",

  // Used in the hero, metadata and Open Graph image.
  headline: "We rebuild everyday software to be simpler, faster and more honest.",
  description:
    "Reborn builds practical, fast, privacy-respecting software. Our first product is Sky Bridge, a fast, private remote desktop app.",

  // TODO(owner): replace with a real, monitored inbox.
  contactEmail: "hello@trademint.online",

  // e.g. https://formspree.io/f/xxxx ; empty = mailto fallback
  contactEndpoint: "",

  // TODO(owner): profile URLs. Empty = hidden.
  social: { linkedin: "", x: "", github: "" },

  // TODO(owner): registered legal entity details for the legal pages. Empty = hidden.
  legal: {
    entityName: "",
    address: "",
    governingLaw: "",
  },

  // Privacy-friendly analytics only. Empty = no tracking script at all.
  analytics: {
    plausibleDomain: "",
  },

  // TODO(owner): add team members, e.g. { name: "…", role: "…" }. Empty = section hidden.
  team: [] as TeamMember[],

  products: [
    {
      slug: "vatt",
      name: "Sky Bridge",
      status: "live",
      statusLabel: "Live – Windows",
      platforms: "Windows · macOS & Linux coming soon",
      url: "https://vatt.trademint.online",
      downloadUrl: "https://vatt.trademint.online/download/skybridge.exe",
      summary: "Fast, private remote desktop that stays under your control.",
      hasPage: true,
      visible: true,
    },
  ] as Product[],

  roadmap: [
    {
      title: "Sky Bridge for Windows",
      status: "live",
      statusLabel: "Live",
      description: "Windows 10 and 11. A single small app with no installer and no sign-up.",
      href: "https://vatt.trademint.online",
    },
    {
      title: "Sky Bridge for macOS",
      status: "soon",
      statusLabel: "Coming soon",
      description: "The same remote desktop, on the Mac.",
    },
    {
      title: "Sky Bridge for Linux",
      status: "soon",
      statusLabel: "Coming soon",
      description: "The same remote desktop, on Linux.",
    },
    {
      title: "More products in the works",
      status: "planned",
      statusLabel: "In the works",
      description: "We will share them when they are ready to use, not before.",
    },
  ] as RoadmapItem[],
} as const;

/** Sky Bridge facts used across the site. Do not add claims that are not true. */
export const vatt = {
  name: "Sky Bridge",
  tagline: "Fast, private remote desktop that stays under your control.",
  availability: "Available for Windows; macOS & Linux coming soon",
  operatingSystem: "Windows 10, Windows 11",
  benefits: [
    {
      title: "No installer, no sign-up",
      body: "A single small app for Windows 10 and 11. Connect with a 9-digit ID and the password you set yourself; it stays until you change it.",
    },
    {
      title: "Consent by default",
      body: "The person at the shared computer approves a viewer once and it is remembered after that. An emergency hotkey ends every session at once.",
    },
    {
      title: "End-to-end encrypted",
      body: "The relay server cannot see your screen or hear your sound.",
    },
    {
      title: "Meeting mode",
      body: "Hear a Zoom, Teams or Meet call on the remote computer and speak into it with your microphone.",
    },
  ],
  details: [
    "Built to stay responsive on slow internet, with sharp, pixel-perfect full screen.",
    "Meeting mode lets you hear a Zoom, Teams or Meet call running on the remote computer and speak into it with your own microphone.",
    "Approve a viewer once and it connects again without asking; remove it any time. A configurable emergency hotkey (Ctrl+Shift+F12) ends every session immediately.",
  ],
} as const;

export function getProduct(slug: string): Product | undefined {
  return site.products.find((p) => p.slug === slug);
}

export const vattProduct = getProduct("vatt")!;
