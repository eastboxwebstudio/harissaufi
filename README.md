# Haris Saufi & Partners

Corporate website for **Haris Saufi & Partners — Peguam Syarie / Syarie Counsel**, Sungai Siput Utara, Perak.

A static, bilingual (Bahasa Melayu / English) site built with Astro. No backend, no database, no
client-side data collection. All consultation enquiries are routed to the firm's official Google Form.

---

## 1. Stack

| Item | Choice |
| --- | --- |
| Framework | Astro 7 (static output) |
| Styling | Hand-written CSS, custom design tokens (`src/styles/global.css`) |
| Type | Playfair Display (headings) + Inter (body), self-hosted via Fontsource |
| JavaScript | ~1 KB inline, progressive enhancement only |
| Images | WebP portraits, PNG brand marks, SVG pattern — all pre-optimised |
| Output | `dist/` — plain HTML, CSS, JS, images |

No UI framework, no CSS framework, no analytics, no cookies, no third-party scripts.

---

## 2. Project structure

```
.
├── astro.config.mjs           # Static output config, site URL
├── package.json
├── public/
│   ├── images/
│   │   ├── brand/             # Monogram + wordmark (navy / ivory)
│   │   ├── portrait/          # Saufi Nasir, responsive WebP crops
│   │   ├── pattern-star.svg   # Geometric pattern used in dark sections
│   │   ├── og-default.jpg     # Social sharing card
│   │   └── icon-512.png
│   ├── favicon*               # Favicons
│   ├── robots.txt
│   ├── site.webmanifest
│   ├── _headers               # Cloudflare Pages headers
│   └── .htaccess              # Optional Apache/cPanel config
├── scripts/
│   ├── prepare-images.mjs     # Derives every image asset from the originals
│   ├── check-links.mjs        # Internal link + anchor validation
│   └── qa.mjs                 # Responsive overflow / meta / console QA
└── src/
    ├── config.ts              # ⭐ Single source of truth for business data
    ├── data/
    │   ├── services.ts        # 8 service categories + items (BM/EN)
    │   └── content.ts         # Estate topics, coverage, process, disclaimers
    ├── i18n/ui.ts             # Interface strings (nav, CTAs, footer)
    ├── lib/schema.ts          # JSON-LD builders
    ├── layouts/BaseLayout.astro
    ├── components/            # Header, Footer, Hero parts, sections, CTAs
    ├── styles/global.css
    └── pages/
        ├── index.astro                     /
        ├── about-us.astro                  /about-us/
        ├── legal-services.astro            /legal-services/
        ├── estate-planning.astro           /estate-planning/
        ├── consultation.astro              /consultation/
        ├── contact.astro                   /contact/
        ├── privacy-policy.astro            /privacy-policy/
        ├── 404.astro                       /404.html
        ├── sitemap.xml.ts                  /sitemap.xml
        └── en/                             English mirror (/en/…)
```

---

## 3. Getting started

Requires Node.js 18+ (built and tested on Node 22).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build → dist/
npm run preview    # serve the built output locally
```

To regenerate image assets from the original logo and photograph:

```bash
node scripts/prepare-images.mjs
```

Source paths for the originals are set at the top of that script. They are only needed when the
firm supplies new photography; the optimised files are already committed in `public/images/`.

---

## 4. Deployment

### Cloudflare Pages

**Option A — direct upload (no Git).** A ready-to-upload folder and ZIP are prepared in `deploy/`:

```
deploy/cloudflare/                            # drag this folder into the Pages dashboard
deploy/haris-saufi-partners-cloudflare.zip    # or upload the ZIP
```

Dashboard → Workers & Pages → Create → Pages → Upload assets. The full walkthrough in Bahasa
Melayu is in `deploy/PANDUAN-CLOUDFLARE.md`. Regenerate the folder after any content change:

```bash
npm run build && rm -rf deploy/cloudflare && mkdir -p deploy/cloudflare && cp -r dist/* deploy/cloudflare/
```

**Option B — Git integration.**

1. Push the repository to GitHub/GitLab.
2. In Cloudflare Pages → **Create project** → connect the repository.
3. Build command: `npm run build` · Build output directory: `dist`
4. Framework preset: **Astro** (or none — the settings above are enough).
5. Node version: set `NODE_VERSION=22` in environment variables if the default is older.
6. After the first deploy, add the custom domain and enable *Always Use HTTPS*.

`public/_headers` is copied into the build and applies security headers plus long-lived caching for
`/_astro/*`.

### cPanel / shared hosting

1. Run `npm run build` locally.
2. Open **File Manager** → `public_html`.
3. Upload **the contents of `dist/`** (not the `dist` folder itself) into `public_html`.
4. Ensure hidden files are visible so `.htaccess` is uploaded as well.
5. Point the domain's document root at `public_html` and enable the free SSL certificate.

The optional `public/.htaccess` adds gzip, browser caching, a custom 404 and canonical
trailing-slash redirects. Directory pages are built as `page/index.html`, so `/about-us/` resolves
without any rewrite rule.

### Any other static host

Upload `dist/` as-is (Netlify, Vercel, S3 + CloudFront, GitHub Pages, Nginx). The site uses
root-absolute asset paths (`/images/...`, `/_astro/...`), so it must be served from the domain root,
not from a subdirectory.

---

## 5. Editing content

Almost everything the firm will want to change lives in two files.

**`src/config.ts`** — business information:
address, telephone numbers, email, WhatsApp number and pre-filled message, Google Maps URL,
consultation form URL, operating hours, lawyer name and designation, route slugs, site URL.

**`src/data/services.ts`** — the eight service categories, each with a Malay and English title,
a one-line summary, a full paragraph and the list of services.

**`src/data/content.ts`** — estate planning topics, consultation coverage, the four process steps,
the five "why consult" points, and the standard disclaimer wording.

**Page copy** (headlines, introductions, page-specific paragraphs) is written directly in the page
files under `src/pages/` and `src/pages/en/`. Each page is a single readable Astro file.

**Images** — replace the files in `public/images/portrait/` keeping the same filenames and aspect
ratios (4:5 for `saufi-nasir-*`, 3:2 for `saufi-nasir-wide-*`), or run `scripts/prepare-images.mjs`
against a new original.

**Navigation labels, button text, footer strings** — `src/i18n/ui.ts`.

---

## 6. Bilingual architecture

- Bahasa Melayu is the default language and is served from the root (`/`, `/about-us/`, …).
- English is served from `/en/` (`/en/`, `/en/about-us/`, …).
- Every page declares `<html lang="ms-MY">` or `en-MY`, a self-referencing canonical, and three
  `hreflang` alternates (`ms-MY`, `en-MY`, `x-default` → BM).
- The BM/EN switcher in the header links to the equivalent page in the other language, not to the
  homepage.
- Shared components (profile, services index, estate highlight, coverage, process, CTA) receive a
  `lang` prop and read the correct strings from `src/data/*`.

---

## 7. SEO implementation

- Unique `<title>` and meta description per page, one `<h1>` per page, ordered `h2`/`h3`.
- Canonical URLs and `hreflang` triplets on all 14 indexable pages.
- Open Graph + Twitter card metadata, 1200×630 social image.
- JSON-LD `@graph`: `WebSite`, `LegalService`/`Attorney`, `Person` (Saufi Nasir), `WebPage`,
  `BreadcrumbList`. No `aggregateRating`, no reviews, no invented credentials.
- `sitemap.xml` generated at build from the route table, with `xhtml:link` alternates.
- `robots.txt` with sitemap reference.
- Descriptive `alt` text on the portrait; decorative images use empty `alt` and `aria-hidden`.
- Breadcrumb navigation on every inner page.
- Local SEO signals: locality, region, postcode, country, area served, Friday opening hours.

Primary keyword targeting (natural placement, no stuffing): *Peguam Syarie Perak*, *Peguam Syarie
Sungai Siput*, *Khidmat Guaman Syarie*, *Konsultasi Guaman Syarie*, *Nasihat Guaman Syarie*,
*Perancangan Harta Islam*, *Konsultasi Faraid*, *Konsultasi Hibah*, *Perkhidmatan Wasiat*.

---

## 8. Awaiting confirmation from the firm

These items are deliberately left unresolved rather than invented:

1. **Domain** — the fallback is `https://harissaufipartners.com` (placeholder). Override it at build
   time without editing code: `PUBLIC_SITE_URL=https://domain-sebenar.com.my npm run build`. It drives
   canonical URLs, hreflang, Open Graph URLs, JSON-LD and the sitemap.
2. **Professional credentials** — the profile section states that academic qualifications,
   experience and memberships will be published once verified. Supply the verified text and replace
   the paragraph in `src/components/ProfileSection.astro` (`showPending` block).
3. **Operating hours for days other than Friday** — currently "contact us for appointment
   availability", as instructed.
4. **Privacy notice** — published as a draft with a visible review banner. The firm must review and
   approve the wording, then remove the banner block in `src/pages/privacy-policy.astro` and
   `src/pages/en/privacy-policy.astro`.
5. **Consultation fee** — no amounts or payment methods are stated anywhere, per instruction.
6. **Additional office locations** — none are claimed; only the Sungai Siput Utara office is listed.

---

## 9. Quality assurance summary

| Check | Result |
| --- | --- |
| Build | 15 routes built, no errors or warnings |
| Internal links | 628 links + anchors validated, 0 broken |
| Responsive overflow | 0 px horizontal overflow at 390 / 768 / 1440 on all 14 pages |
| Console errors | None on any page |
| Meta | Unique title + description + canonical + 3 hreflang on every page |
| Images | All have `alt`; portrait served as responsive WebP with `srcset` |
| Homepage weight | ~185 KB total transfer, 9 requests |
| Fonts | Self-hosted, `font-display: swap`, latin subset only |
| Accessibility | Skip link, focus-visible rings, `aria-expanded` + `inert` mobile menu, Escape to close, 44 px touch targets, semantic landmarks, `prefers-reduced-motion` respected |
| JS | One small progressive-enhancement script; the site is fully readable without it |

Re-run the checks any time with:

```bash
npm run build
node scripts/check-links.mjs
node scripts/qa.mjs        # requires `npm run preview` running on :4321
```

---

## 10. Notes on design and content integrity

- The portrait of Saufi Nasir is the firm's own photograph, cropped only — never retouched,
  replaced with stock imagery, or generated.
- The monogram is derived from the supplied logo file; no new logo was drawn.
- No testimonials, case results, success rates, awards, team size or founding date appear anywhere.
- Service names are reproduced exactly as supplied. No additional services were introduced.
- Every page carries the general-information disclaimer in the footer; the privacy page repeats it.
- Consultation CTAs always open the official Google Form in a new tab, and the privacy notice about
  that form appears on the consultation page, in the shared consultation band, and in the form card.

---

© Haris Saufi & Partners. Site prepared for the firm's review and deployment.
