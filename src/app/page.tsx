import type { Metadata } from "next";
import { site } from "@/config/site";
import { RebornMark } from "@/components/Logo";
import { PrinciplesGrid } from "@/components/Principles";
import { VattFeature } from "@/components/VattFeature";
import { VattAppJsonLd } from "@/components/VattAppJsonLd";
import { Arrow, Button, Container, Eyebrow, StatusBadge } from "@/components/ui";
import { pageMetadata, tagline } from "@/lib/content";
import { vattProduct } from "@/config/site";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <RebornMark
          className="loop-spin pointer-events-none absolute -right-24 top-6 h-[26rem] w-[26rem] text-accent opacity-[0.06] sm:-right-10"
        />
        <Container className="relative pb-16 pt-16 sm:pb-24 sm:pt-28">
          <div className="max-w-3xl">
            {tagline && <Eyebrow>{tagline}</Eyebrow>}
            <h1 className="font-display mt-4 text-[2.5rem] font-semibold leading-[1.08] sm:text-6xl">
              {site.headline}
            </h1>
            <p className="rise rise-1 mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {site.company} builds practical, fast, privacy-respecting software. The name stands for renewal:
              taking the tools you use every day and making them better from the ground up.
            </p>
            <div className="rise rise-2 mt-9 flex flex-wrap gap-3">
              <Button href={vattProduct.url}>
                Meet Sky Bridge, our first product <Arrow />
              </Button>
              <Button href="/about/" variant="secondary">
                About us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured product */}
      <Container>
        <VattFeature />
      </Container>

      {/* Principles */}
      <Container className="pt-24 sm:pt-32">
        <div className="max-w-2xl">
          <Eyebrow>What we believe</Eyebrow>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">Four rules we build by.</h2>
        </div>
        <div className="mt-10">
          <PrinciplesGrid />
        </div>
      </Container>

      {/* Roadmap */}
      <Container className="pt-24 sm:pt-32">
        <div className="max-w-2xl">
          <Eyebrow>What&rsquo;s next</Eyebrow>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">One product live. More on the way.</h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.roadmap.map((item) => {
            const body = (
              <>
                <StatusBadge status={item.status} label={item.statusLabel} />
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </>
            );
            return (
              <li key={item.title}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="lift block h-full rounded-2xl border border-line bg-surface p-6 hover:border-accent/50"
                  >
                    {body}
                  </a>
                ) : (
                  <div
                    className={`h-full rounded-2xl border p-6 ${
                      item.status === "planned" ? "border-dashed border-line" : "border-line bg-surface"
                    }`}
                  >
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>

      {/* Contact CTA */}
      <Container className="pt-24 sm:pt-32">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[1.75rem] border border-line bg-surface-2 p-8 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Talk to us.</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Questions, feedback on Sky Bridge, or an idea for a tool that deserves a rebuild. We read every message.
            </p>
          </div>
          <Button href="/contact/">
            Contact {site.company} <Arrow />
          </Button>
        </div>
      </Container>

      <VattAppJsonLd />
    </>
  );
}
