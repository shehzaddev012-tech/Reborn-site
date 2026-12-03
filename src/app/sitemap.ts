import type { MetadataRoute } from "next";
import { visibleProducts, absoluteUrl } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/products/",
    ...visibleProducts.filter((p) => p.hasPage).map((p) => `/products/${p.slug}/`),
    "/contact/",
    "/privacy/",
    "/terms/",
  ];
  return paths.map((p) => ({
    url: absoluteUrl(p),
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.6,
  }));
}
