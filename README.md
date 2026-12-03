# Reborn website

The company website for **Reborn**, served at <https://reborn.trademint.online>. Reborn's first product,
Vatt, has its own site at <https://vatt.trademint.online> (a separate project and deployment).

Next.js (App Router, TypeScript) + Tailwind CSS, exported as a **fully static site** in `out/`. There is no
server runtime: no API routes, server actions, middleware or ISR.

## Local development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # writes the static site to out/
npm run serve      # preview out/ at http://localhost:4173
```

## Editing content: `src/config/site.ts`

Every URL, email and company detail lives in `src/config/site.ts`.

| Field | What it does |
| --- | --- |
| `company`, `url` | Company name and canonical site URL (used for metadata, sitemap, JSON-LD). |
| `headline`, `description` | Hero sentence and default meta description. |
| `tagline` | `TODO(owner)`. Shown above the hero and in the footer once filled. |
| `contactEmail` | `TODO(owner)`: currently `hello@trademint.online`; replace with a monitored inbox. |
| `contactEndpoint` | Form service URL, e.g. `https://formspree.io/f/xxxx`. Empty = the form opens the visitor's email app (`mailto:`). |
| `social` | LinkedIn / X / GitHub URLs. Empty entries are hidden. |
| `legal` | Legal entity name, address and governing law for the footer and legal pages. Empty = hidden. |
| `analytics.plausibleDomain` | Privacy-friendly Plausible analytics. Empty = no tracking script at all. |
| `team` | Team members for the About page. Empty = section hidden. |
| `products` | Product cards (`/products`, footer). `status`: `live` or `soon`; `visible: false` hides a card. |
| `roadmap` | "What's next" cards on the home page and upcoming cards on `/products`. |
| `vatt` | Facts about Vatt used on the site. Only add claims that are true. |

**Placeholders.** Values that are empty or start with `TODO` are hidden at build time, so unfinished
content never appears on the live site. Fill them in and rebuild.

The legal pages (`/privacy`, `/terms`) are marked as drafts; have them reviewed before relying on them.

## Building and deploying

```bash
npm install && npm run build
```

Upload the contents of `out/` to any static host (Netlify, Cloudflare Pages, Vercel, S3, GitHub Pages)
or to a directory on an existing server. URLs use trailing slashes (`/about/` → `out/about/index.html`),
and `out/404.html` is the not-found page.

### Caddy (existing server)

```caddyfile
reborn.trademint.online {
    root * /var/www/reborn
    encode zstd gzip

    redir /vatt  https://vatt.trademint.online/ permanent
    redir /vatt/ https://vatt.trademint.online/ permanent

    @assets path /_next/static/*
    header @assets Cache-Control "public, max-age=31536000, immutable"

    try_files {path} {path}/index.html
    file_server
    handle_errors {
        rewrite * /404.html
        file_server
    }
}
```

### Nginx

```nginx
server {
    listen 443 ssl http2;
    server_name reborn.trademint.online;
    root /var/www/reborn;

    location = /vatt  { return 301 https://vatt.trademint.online/; }
    location = /vatt/ { return 301 https://vatt.trademint.online/; }

    location /_next/static/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
    location / { try_files $uri $uri/index.html =404; }
    error_page 404 /404.html;

    # ssl_certificate / ssl_certificate_key: e.g. from certbot
}
```

## Redirects

`/vatt` on this site goes to `https://vatt.trademint.online/`.

- `out/vatt/index.html` is a static fallback (meta refresh plus a visible link), so it works on any host.
- A real `301` is better. Host examples:

**Netlify / Cloudflare Pages**: `public/_redirects` is copied into `out/` automatically:

```
/vatt   https://vatt.trademint.online/   301
/vatt/  https://vatt.trademint.online/   301
```

**Vercel** (`vercel.json`):

```json
{
  "redirects": [
    { "source": "/vatt", "destination": "https://vatt.trademint.online/", "permanent": true },
    { "source": "/vatt/", "destination": "https://vatt.trademint.online/", "permanent": true }
  ]
}
```

**Caddy / Nginx**: see the snippets above.

No `www.` host is used for this site, so no `www` redirect is configured.

## DNS

| Name | Type | Value | Purpose |
| --- | --- | --- | --- |
| `reborn.trademint.online` | A | `177.202.253.63` | This site |
| `vatt.trademint.online` | (per the Vatt deployment) | | Vatt product site, separate project |

If you deploy to a static host instead of the server above, use the CNAME or A records that host gives you.

## Project structure

```
src/
  config/site.ts       all company details, products, roadmap, links
  lib/content.ts       placeholder handling + shared page metadata
  lib/brand-images.tsx OG image and PNG icons (rendered at build time)
  components/          header, footer, logos, Vatt visual, contact form, UI bits
  app/                 pages: /, /about, /products, /products/vatt, /contact, /privacy, /terms, /vatt, 404
                       plus sitemap.xml, robots.txt, manifest, og.png, icon PNGs
public/                icon.svg, _redirects
scripts/serve.mjs      tiny local preview server for out/
```

Fonts use the system font stacks (a sans-serif for text, a serif for headings), so builds never depend on
downloading fonts. Motion is CSS-only and switched off for `prefers-reduced-motion`.
