import type { Metadata } from "next";
import { vattProduct } from "@/config/site";
import { Arrow, Button, Container } from "@/components/ui";

const target = `${vattProduct.url.replace(/\/$/, "")}/`;

// Static fallback for hosts without redirect rules. Prefer a real 301 (see README).
export const metadata: Metadata = {
  title: "Sky Bridge",
  description: "Redirecting to the Sky Bridge website.",
  robots: { index: false, follow: true },
  alternates: { canonical: target },
};

export default function VattRedirectPage() {
  return (
    <Container className="py-24 sm:py-32">
      {/* React 19 hoists this <meta> into <head>. */}
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <div className="max-w-xl">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Taking you to Sky Bridge…</h1>
        <p className="mt-4 text-lg text-muted">
          Sky Bridge has its own website. If you are not redirected automatically, use the link below.
        </p>
        <div className="mt-8">
          <Button href={target}>
            Go to {new URL(target).host} <Arrow />
          </Button>
        </div>
      </div>
    </Container>
  );
}
