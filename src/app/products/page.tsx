import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { VattMark } from "@/components/Logo";
import { Arrow, Container, PageIntro, StatusBadge } from "@/components/ui";
import { pageMetadata, visibleProducts } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: `Software made by ${site.company}. Sky Bridge, a fast, private remote desktop app, is our first product.`,
  path: "/products/",
});

export default function ProductsPage() {
  const upcoming = site.roadmap.filter((r) => r.status !== "live");
  return (
    <>
      <PageIntro eyebrow="Products" title="What we make.">
        <p>Each product does one job well. Sky Bridge is the first.</p>
      </PageIntro>

      <Container className="pt-14">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((p) => (
            <li key={p.slug} className="lift flex flex-col rounded-2xl border border-line bg-surface p-7 hover:border-accent/50">
              <div className="flex items-center justify-between gap-3">
                {p.slug === "vatt" ? (
                  <VattMark className="h-11 w-11" />
                ) : (
                  <span className="h-11 w-11 rounded-[10px] bg-surface-2" aria-hidden="true" />
                )}
                <StatusBadge status={p.status} label={p.statusLabel} />
              </div>
              <h2 className="mt-5 text-2xl font-semibold">{p.name}</h2>
              <p className="mt-2 leading-relaxed text-muted">{p.summary}</p>
              <p className="mt-3 text-sm text-muted">{p.platforms}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm font-medium">
                <a href={p.url} className="inline-flex items-center gap-1.5 text-accent hover:underline">
                  Visit {new URL(p.url).host} <Arrow />
                </a>
                {p.hasPage && (
                  <Link href={`/products/${p.slug}/`} className="text-muted hover:text-fg">
                    Summary
                  </Link>
                )}
              </div>
            </li>
          ))}

          {upcoming.map((r) => (
            <li key={r.title} className="flex flex-col rounded-2xl border border-dashed border-line p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="h-11 w-11 rounded-[10px] border border-dashed border-line" aria-hidden="true" />
                <StatusBadge status={r.status} label={r.statusLabel} />
              </div>
              <h2 className="mt-5 text-2xl font-semibold">{r.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{r.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
