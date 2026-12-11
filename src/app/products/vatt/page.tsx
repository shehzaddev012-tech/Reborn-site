import type { Metadata } from "next";
import { site, vatt, vattProduct } from "@/config/site";
import { VattMark } from "@/components/Logo";
import { VattVisual } from "@/components/VattVisual";
import { VattAppJsonLd } from "@/components/VattAppJsonLd";
import { Arrow, Button, Container, StatusBadge } from "@/components/ui";
import { pageMetadata } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Sky Bridge",
  description: `${vatt.tagline} Made by ${site.company}. ${vatt.availability}.`,
  path: "/products/vatt/",
});

export default function VattSummaryPage() {
  const host = new URL(vattProduct.url).host;
  return (
    <>
      <Container className="pt-16 sm:pt-24">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex gap-2">
            <li>
              <a href="/products/" className="hover:text-fg">
                Products
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-fg">
              Sky Bridge
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-14 lg:grid-cols-2">
          <div className="rise">
            <div className="flex items-center gap-3">
              <VattMark className="h-12 w-12" />
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{vatt.name}</h1>
            </div>
            <div className="mt-5">
              <StatusBadge status="live" label={vattProduct.statusLabel} />
            </div>
            <p className="mt-5 text-xl leading-snug">{vatt.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">
              Sky Bridge is {site.company}&rsquo;s first product: remote desktop for Windows 10 and 11 as a single small
              app, with no installer and no sign-up. macOS and Linux are coming soon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={vattProduct.url}>
                Visit {host} <Arrow />
              </Button>
              {vattProduct.downloadUrl && (
                <Button href={vattProduct.downloadUrl} variant="secondary">
                  Download for Windows
                </Button>
              )}
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-vatt-ink px-5 pb-8 pt-12 sm:px-8">
            <VattVisual />
          </div>
        </div>
      </Container>

      <Container className="pt-20">
        <h2 className="font-display text-3xl font-semibold">In short</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {vatt.benefits.map((b) => (
            <li key={b.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{b.body}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-8 space-y-2 text-[0.95rem] leading-relaxed text-muted">
          {vatt.details.map((d) => (
            <li key={d} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted">
          Everything else about Sky Bridge, including help and downloads, lives on its own site:{" "}
          <a href={vattProduct.url} className="font-medium text-accent hover:underline">
            {host}
          </a>
          .
        </p>
      </Container>

      <VattAppJsonLd />
    </>
  );
}
