import type { Metadata } from "next";
import { site, vattProduct } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";
import { Container, PageIntro } from "@/components/ui";
import { pageMetadata } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${site.company}.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Get in touch.">
        <p>Questions, feedback or ideas. Write to us and a person will read it.</p>
      </PageIntro>
      <Container className="pt-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <ContactForm endpoint={site.contactEndpoint} email={site.contactEmail} />
          </div>
          <aside className="space-y-8 text-[0.95rem]">
            <div>
              <h2 className="font-semibold">Email</h2>
              <a href={`mailto:${site.contactEmail}`} className="mt-1 inline-block break-all text-accent hover:underline">
                {site.contactEmail}
              </a>
            </div>
            <div>
              <h2 className="font-semibold">Help with Sky Bridge</h2>
              <p className="mt-1 leading-relaxed text-muted">
                Guides and downloads for Sky Bridge are on{" "}
                <a href={vattProduct.url} className="text-accent hover:underline">
                  {new URL(vattProduct.url).host}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
