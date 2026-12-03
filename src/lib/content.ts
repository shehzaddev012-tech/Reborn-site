import type { Metadata } from "next";
import { site } from "@/config/site";

/** True when an owner-supplied value is real content, not an empty or TODO placeholder. */
export function isFilled(value: string | null | undefined): value is string {
  if (!value) return false;
  const v = value.trim();
  return v.length > 0 && !v.toUpperCase().startsWith("TODO");
}

export const tagline = isFilled(site.tagline) ? site.tagline : null;

export const socialLinks = (
  [
    ["LinkedIn", site.social.linkedin],
    ["X", site.social.x],
    ["GitHub", site.social.github],
  ] as const
)
  .filter(([, href]) => isFilled(href))
  .map(([label, href]) => ({ label, href }));

export const team = site.team.filter((m) => isFilled(m.name));

export const visibleProducts = site.products.filter((p) => p.visible !== false);

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/** Per-page metadata with Open Graph and Twitter fields filled in consistently. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} · ${site.company}` : `${site.company} — ${site.headline}`;
  return {
    title: title ?? { absolute: `${site.company} — ${site.headline}` },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.company,
      locale: "en",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.company}: ${site.headline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
