import type { Metadata } from "next";
import { RebornMark } from "@/components/Logo";
import { Arrow, Button, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <div className="flex max-w-xl flex-col items-start">
        <RebornMark className="h-12 w-12 text-accent" />
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-accent">404</p>
        <h1 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">This page does not exist.</h1>
        <p className="mt-4 text-lg text-muted">
          It may have moved, or the link may be wrong. Let&rsquo;s start again from the beginning.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">
            Back to home <Arrow />
          </Button>
          <Button href="/products/" variant="secondary">
            See our products
          </Button>
        </div>
      </div>
    </Container>
  );
}
