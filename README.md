# Hamza Shoukat — Portfolio

A cinematic personal portfolio with a terracotta hero (animated video scene),
a cream editorial About + Experience, and a charcoal "Things I've built"
projects section with custom technical illustrations.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
Lenis (smooth scroll) · lucide-react. Fonts: Playfair Display (serif), Space
Grotesk (display), Inter (body).

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

---

## Editing content

Everything is in one file: [`src/config/portfolio.config.ts`](src/config/portfolio.config.ts) —
identity, hero copy, About bio, experience, projects, skills, services,
contact details, socials and SEO. No design code needs to change.

---

## Assets

| Asset | Path | Notes |
|------|------|-------|
| Hero video (Google Flow scene) | `public/videos/hero.mp4` | autoplays muted; sound enables on first interaction |
| Hero poster | `public/images/hero-poster.jpg` | shown before the video plays |
| About portrait | `public/images/portrait.jpg` | real photo |
| Résumé / CV | `public/documents/resume.pdf` | not linked in the UI yet |
| OG / social image | `public/images/og.png` | 1200×630 |

**Replacing the hero video:** drop a new `.mp4` at `public/videos/hero.mp4`
(the Flow animation). It's a contained panel, `object-contain`, anchored
bottom-right, so the whole character stays visible.

The two project illustrations are hand-built SVG components in
[`src/components/illustrations/`](src/components/illustrations/) — not images.

---

## Project structure

```
app/
  layout.tsx            fonts, SEO metadata, JSON-LD, providers
  page.tsx              Hero → About → Experience → Projects → Expertise → Skills → Contact
  template.tsx          route transition
  globals.css           base styles + tokens
  sitemap.ts, robots.ts SEO routes
  projects/[slug]/      pre-rendered project case-study pages
src/
  components/           Navbar, Hero, About, Experience, Projects, Expertise,
                        Skills, Testimonials, Contact, Footer, Preloader,
                        CustomCursor, SmoothScroll, Reveal
    illustrations/      GeneraliArchitecture, SuthraFieldOps (custom SVG)
  config/portfolio.config.ts
  lib/scroll.ts
public/                 images, documents, videos
```

---

## Deploy to Vercel

1. Push to a GitHub repo (the `.gitignore` keeps `public/videos/hero.mp4`
   tracked while ignoring other stray `.mp4` files).
2. Import at [vercel.com/new](https://vercel.com/new) — framework auto-detected
   as Next.js, no settings needed.

Before deploying, set your real domain in `seo.url` and add your GitHub URL in
`socials` (both in the config).

---

## Notes

- The hero video has audio; browsers block autoplay with sound, so it starts
  muted and enables on the visitor's first click/tap (plus a speaker toggle).
- `prefers-reduced-motion` is respected; the custom cursor is desktop-only.
- Project detail pages only render sections that have real content.
