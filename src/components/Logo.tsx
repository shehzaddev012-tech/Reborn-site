import { site } from "@/config/site";

/**
 * Reborn mark: a loop that turns back on itself (renewal) around a small
 * point (the new start). Drawn on a 32px grid with thick strokes so it holds
 * up at 16px.
 */
export function RebornMark({ className = "h-7 w-7", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      <path
        d="M26 16a10 10 0 1 1-2.93-7.07"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M23.6 3.4v5.9h-5.9"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="3.2" fill="currentColor" />
    </svg>
  );
}

export function RebornLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <RebornMark className="h-7 w-7 text-accent" />
      <span className="font-display text-[1.35rem] font-semibold tracking-tight">{site.company}</span>
    </span>
  );
}

/**
 * Stand-in Vatt mark (a "V" charged like a spark). The Vatt product site owns
 * the canonical Vatt brand; swap this SVG for its icon when it is final.
 */
export function VattMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <rect width="32" height="32" rx="8" fill="var(--vatt-ink)" />
      <path
        d="M8 9l8 15 8-15"
        stroke="var(--vatt)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="8" r="2" fill="var(--vatt)" />
    </svg>
  );
}
