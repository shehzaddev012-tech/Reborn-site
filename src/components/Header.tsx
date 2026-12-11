import Link from "next/link";
import { vattProduct } from "@/config/site";
import { RebornLogo } from "./Logo";
import { NavLinks } from "./NavLinks";

function VattPill({ className = "" }: { className?: string }) {
  return (
    <a
      href={vattProduct.url}
      className={`inline-flex items-center gap-2 rounded-full bg-vatt-ink px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/10 transition-colors hover:bg-vatt-ink-2 ${className}`}
    >
      <span className="live-dot h-2 w-2 rounded-full bg-vatt" aria-hidden="true" />
      Sky Bridge
      <span className="sr-only"> (opens the Sky Bridge product site)</span>
    </a>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link href="/" className="rounded-md" aria-label="Reborn home">
          <RebornLogo />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          <NavLinks className="flex items-center gap-6 text-[0.95rem]" linkClassName="py-2 transition-colors" />
          <VattPill />
        </div>

        {/* Mobile: native <details> keeps it keyboard accessible without JavaScript. */}
        <div className="flex items-center gap-2 md:hidden">
          <VattPill />
          <details className="group relative">
            <summary
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line text-fg"
              aria-label="Menu"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 group-open:hidden" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 24 24" className="hidden h-5 w-5 group-open:block" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute right-0 top-12 w-52 rounded-xl border border-line bg-surface p-2 shadow-lg">
              <NavLinks className="flex flex-col" linkClassName="block rounded-lg px-3 py-2.5 hover:bg-surface-2" />
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
