import { vatt, vattProduct } from "@/config/site";
import { VattMark } from "./Logo";
import { VattVisual } from "./VattVisual";
import { Arrow, Button } from "./ui";

export function VattFeature() {
  const host = new URL(vattProduct.url).host;
  return (
    <section
      aria-labelledby="vatt-heading"
      className="relative overflow-hidden rounded-[1.75rem] bg-vatt-ink px-5 ring-1 ring-white/10 py-12 text-white sm:px-10 sm:py-16 lg:px-14"
    >
      {/* Soft amber glow, purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--vatt), transparent 65%)" }}
      />
      <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-vatt">Our first product</p>
          <div className="mt-5 flex items-center gap-3">
            <VattMark className="h-11 w-11 ring-1 ring-white/15 rounded-[10px]" />
            <h2 id="vatt-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
              {vatt.name}
            </h2>
          </div>
          <p className="mt-5 max-w-lg text-xl leading-snug text-white/90">{vatt.tagline}</p>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {vatt.benefits.map((b) => (
              <li key={b.title}>
                <h3 className="flex items-center gap-2 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-vatt" aria-hidden="true" />
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{b.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="currentColor">
              <path d="M1 2.5l6-.8v5.8H1V2.5zm7-1l7-1v7H8v-6zM1 8.5h6v5.8l-6-.8v-5zm7 0h7v7l-7-1v-6z" />
            </svg>
            {vatt.availability}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={vattProduct.url} variant="vatt">
              Visit {host} <Arrow />
            </Button>
            {vattProduct.downloadUrl && (
              <Button href={vattProduct.downloadUrl} variant="ghost-dark">
                Download for Windows
              </Button>
            )}
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <VattVisual />
        </div>
      </div>
    </section>
  );
}
