import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "vatt" | "ghost-dark";
  external?: boolean;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-medium transition-colors";

const variants = {
  primary: "bg-accent text-accent-fg hover:bg-accent-hover",
  secondary: "border border-line bg-surface text-fg hover:border-fg/40",
  vatt: "bg-vatt text-vatt-ink hover:brightness-110",
  "ghost-dark": "border border-white/20 text-white hover:border-white/50",
};

export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external || /^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{children}</p>;
}

export function StatusBadge({ status, label }: { status: "live" | "soon" | "planned"; label: string }) {
  const styles = {
    live: "bg-accent-soft text-accent",
    soon: "bg-surface-2 text-fg",
    planned: "bg-surface-2 text-muted",
  }[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>
      {status === "live" && <span className="live-dot h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {label}
    </span>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Container className="pt-16 sm:pt-24">
      <div className="rise max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 text-lg leading-relaxed text-muted">{children}</div>}
      </div>
    </Container>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON; escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
