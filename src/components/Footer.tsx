import Link from "next/link";
import { site } from "@/config/site";
import { isFilled, socialLinks, tagline, visibleProducts } from "@/lib/content";
import { RebornLogo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const owner = isFilled(site.legal.entityName) ? site.legal.entityName : site.company;
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block rounded-md" aria-label="Reborn home">
            <RebornLogo />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {tagline ?? "Practical, fast, privacy-respecting software."}
          </p>
          {isFilled(site.legal.address) && (
            <p className="mt-3 text-sm text-muted">{site.legal.address}</p>
          )}
        </div>

        <div>
          <h2 className="text-sm font-semibold">Products</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {visibleProducts.map((p) => (
              <li key={p.slug}>
                <a href={p.url} className="text-muted hover:text-fg">
                  {p.name}
                </a>
              </li>
            ))}
            <li>
              <Link href="/products/" className="text-muted hover:text-fg">
                All products
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/about/" className="text-muted hover:text-fg">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="text-muted hover:text-fg">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="text-muted hover:text-fg">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="text-muted hover:text-fg">
                Terms
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Get in touch</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${site.contactEmail}`} className="break-all text-muted hover:text-fg">
                {site.contactEmail}
              </a>
            </li>
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a href={s.href} rel="me noopener" className="text-muted hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted sm:px-6">
          © {year} {owner}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
