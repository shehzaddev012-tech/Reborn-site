import type { Metadata } from "next";
import { site, vattProduct } from "@/config/site";
import { PrinciplesGrid } from "@/components/Principles";
import { Arrow, Button, Container, Eyebrow, PageIntro } from "@/components/ui";
import { pageMetadata, team } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `Why ${site.company} exists: renewing everyday software so it is simpler, faster and more honest.`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="Renewal, applied to software.">
        <p>
          {site.company} builds practical, fast, privacy-respecting software. The name stands for renewal: we
          take everyday tools and rebuild them so they are simpler, faster and more honest.
        </p>
      </PageIntro>

      <Container className="pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2">
          <section aria-labelledby="story">
            <h2 id="story" className="font-display text-2xl font-semibold sm:text-3xl">
              Our story
            </h2>
            <div className="mt-4 space-y-4 text-[1.05rem] leading-relaxed text-muted">
              <p>
                Many tools people rely on every day have grown heavy. They ask for accounts before they do
                anything, slow down on ordinary connections, and are not always clear about what they do with
                your data.
              </p>
              <p>
                We started {site.company} to rebuild tools like these from the ground up. Our first product is
                Sky Bridge, a remote desktop app for Windows that runs as a single small app, with no installer and no
                sign-up, and asks the person at the shared computer before anyone connects.
              </p>
            </div>
          </section>
          <section aria-labelledby="mission">
            <h2 id="mission" className="font-display text-2xl font-semibold sm:text-3xl">
              Our mission
            </h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              Make software that is quick to start, respectful of the people using it, and honest about what it
              does. Each product should solve one real problem well, and keep doing so on modest hardware and
              slow internet.
            </p>
            <div className="mt-6">
              <Button href={vattProduct.url} variant="secondary">
                See Sky Bridge <Arrow />
              </Button>
            </div>
          </section>
        </div>
      </Container>

      <Container className="pt-20 sm:pt-28">
        <Eyebrow>Principles</Eyebrow>
        <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">What we believe</h2>
        <div className="mt-10">
          <PrinciplesGrid />
        </div>
      </Container>

      {team.length > 0 && (
        <Container className="pt-20 sm:pt-28">
          <Eyebrow>Team</Eyebrow>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">The people behind {site.company}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-lg font-semibold">{m.name}</p>
                <p className="text-sm text-accent">{m.role}</p>
                {m.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>}
              </li>
            ))}
          </ul>
        </Container>
      )}
    </>
  );
}
