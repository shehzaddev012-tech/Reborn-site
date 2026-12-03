import type { ReactNode } from "react";
import { Container } from "./ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Container className="pt-16 sm:pt-24">
      <article className="max-w-3xl">
        <p
          role="note"
          className="rounded-xl border border-dashed border-accent/60 bg-accent-soft px-4 py-3 text-sm text-fg"
        >
          <strong>Draft.</strong> This page is a working draft and has not been reviewed by a lawyer. It will be
          replaced by a final version.
        </p>
        <h1 className="font-display mt-8 text-4xl font-semibold sm:text-5xl">{title}</h1>
        <div className="mt-8 space-y-6 leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg [&_a]:text-accent [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </article>
    </Container>
  );
}
