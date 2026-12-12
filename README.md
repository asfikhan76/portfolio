# Muhammad Asfandyar | Full Stack & AI/ML Developer

Personal portfolio of Muhammad Asfandyar, a full stack, AI/ML and cybersecurity developer from Peshawar, Pakistan. Single page (Home, About, Skills, Projects, Contact) with hash-anchor navigation, light and dark themes, and GSAP motion that falls back to a static layout under reduced motion.

The design system (typography, surfaces, motion, theme) was carried over from Umair Nadeem's portfolio site. All copy, data, names, links and images are Asfandyar's; the source of every fact is his earlier static portfolio site.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack), React 19, TypeScript 5.9
- Tailwind CSS 4, CSS-first: design tokens live in `@theme` in `app/globals.css` (no `tailwind.config.js`)
- GSAP 3 with `@gsap/react` (ScrollTrigger, ScrollSmoother, SplitText)
- cobe (the About time zone globe), canvas-confetti (the copy-email star burst)
- lucide-react icons, Simple Icons logos on the Skills & Tools wall
- Fonts via `next/font`: EB Garamond, Alata, Source Code Pro

## Getting started

Requires Node.js 22.x (pinned in `package.json` `engines`) and npm. Newer Node versions build fine but npm prints an `EBADENGINE` warning.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (`next build` does not lint) |
| `npx tsc --noEmit` | Type check |

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The site's absolute origin. Every absolute URL (canonical, Open Graph, sitemap, robots, JSON-LD) is built from it in `lib/site-url.ts`. Falls back to `http://localhost:3000` for development; a production build without it logs a warning. It is inlined at build time, so changing it needs a redeploy. |
| `GOOGLE_SITE_VERIFICATION` | Optional. The `content` value from Google Search Console's "HTML tag" verification. When it is set at build time, every page carries the `google-site-verification` meta tag; without it, nothing is added. Not needed if you verify the domain through DNS. |

No value is set yet: the site is not deployed.

## Project layout

```
app/          layout (fonts, metadata), page, globals.css, icons, manifest,
              opengraph-image, twitter-image, sitemap, robots,
              book-a-call/ (WhatsApp CTA), credits/ (logo licenses)
components/   one file per section (Navbar, Hero, About, Skills, Experience,
              Contact, Footer), shared controls, and their parts in subfolders
lib/          content.ts (all site copy), site-url.ts, theme, scroll, motion,
              tool-icons.ts, and GSAP helpers
public/       asfand-portrait.jpg (More About frame, JSON-LD and SEO image),
              asfi-cutout.png (the About card's cut-out),
              muhammad-asfandyar-cv.pdf (resume), Android icons, textures
assets/       non-public sources: Open Graph image fonts with their OFL
              licenses, the /book-a-call moon texture source
scripts/      moon-texture.mjs (renders that texture to public/textures/)
```

All copy comes from `lib/content.ts`; edit it there, not in the components.

## What changed from the source site

- **Identity:** an "MA" serif monogram (EB Garamond capitals, M up left, A down right with a thin gap where it crosses the M), the same kind of mark as Umair Nadeem's "UN". Source of truth: `assets/brand/ma-monogram.svg`; `components/brand/Logo.tsx` holds the same path. `app/icon.svg`, `app/icon1.png`, `app/favicon.ico`, `app/apple-icon.png`, and the Android icons are rendered from it.
- **Experience = 1 role + 16 projects:** the section (nav label "Experience") opens with his freelance role from the CV (`kind: "role"`, briefcase glyph; also the About bento's current-role card), then his projects (rocket glyph), each optionally dated and linkable; the intro headline is "Sixteen projects, built end to end."
- **`/book-a-call` is a WhatsApp CTA** (`components/book/WhatsAppCta.tsx`), not a Cal.com embed, so the CSP in `next.config.js` has no `app.cal.com` route exception.
- **Skills wall:** exactly 32 logo tiles (rows of 4/8/16 fill evenly). Tools with no usable logo (Nmap, VS Code, HTML/CSS, Vite, SQL) are text chips in the About marquee (`content.featuredTools`).
- **Time zone:** one Peshawar pin, `Asia/Karachi`, status capsule reads `PEW`.
- **Contact:** email, WhatsApp, GitHub, LinkedIn, Instagram, Facebook; no phone number in site text (the resume PDF keeps what it has).

## Notes

- The site is static: no forms, API routes, server actions, or cookies. Email and WhatsApp are the only direct contact methods.
- SEO: per-page title and description, canonical URL, Open Graph and Twitter cards with a generated 1200x630 image, `sitemap.xml`, `robots.txt`, and a JSON-LD `Person`.
- Not deployed yet.

## Credits

Tool logos via [Simple Icons](https://simpleicons.org/); all marks belong to their owners. Git logo by Jason Long, CC BY 3.0. Tux by Larry Ewing and Simon Budig, CC BY-SA 3.0. Python logo used under its trademark permission. EB Garamond and Source Code Pro are licensed under the SIL Open Font License 1.1. Full notices: `/credits` (`content.credits`).
