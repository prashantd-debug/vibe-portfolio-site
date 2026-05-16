# Agent guide: Pete McPherson portfolio site

This file documents the project for AI agents and developers: purpose, stack, structure, local setup (including macOS toolchain issues we hit), and deployment.

## Project purpose

Static portfolio site for **Pete McPherson** that:

1. Educates visitors about Pete (background, accomplishments, projects).
2. Drives newsletter signups via a prominent email capture CTA on key pages.

All page copy, project details, and images are **placeholders** until Pete replaces them.

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | [Astro](https://astro.build) (static, minimal JS by default) |
| Styling | Tailwind CSS via `@astrojs/tailwind` |
| Sitemap | `@astrojs/sitemap` |
| Hosting target | Cloudflare Pages (`dist` output) |
| Fonts | Fontshare: **Khand** (headings), **Switzer** (body) |

### npm scripts

```bash
npm run dev      # local dev server (default http://localhost:4321)
npm run build    # production build → dist/
npm run preview  # serve dist/ locally
```

## Design system

- **Aesthetic:** clean, minimal, bold; generous whitespace; no clutter.
- **Colors:** white `#ffffff`, black `#000000`, accent red `#E10600` (CTAs, active nav, highlights).
- **Typography:** headings `font-heading` (Khand, uppercase); body `font-body` (Switzer).
- **Layout:** content max width ~960px (`max-w-5xl`), centered, responsive padding.

Font link (already in `BaseLayout.astro`):

```html
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400&f[]=khand@700&display=swap" rel="stylesheet" />
```

## Site structure

### Pages (`src/pages/`)

| Route | File | Notes |
|-------|------|--------|
| `/` | `index.astro` | Hero, primary newsletter form, intro + link to projects |
| `/about` | `about.astro` | Placeholder story; newsletter section at bottom |
| `/projects` | `projects.astro` | Grid of `ProjectCard`; newsletter at bottom |

Each page uses `BaseLayout.astro` with unique `<title>` and meta description.

### Components (`src/components/`)

| Component | Role |
|-----------|------|
| `Header.astro` | Logo/title left; nav Home / About / Projects right; **active route** styled with accent color |
| `Footer.astro` | Centered copyright; **dynamic year** via `new Date().getFullYear()` |
| `NewsletterForm.astro` | Email + submit; **no backend** — placeholder `<form action="#">` |
| `ProjectCard.astro` | Title, description, placeholder link |

### Layout & styles

- `src/layouts/BaseLayout.astro` — HTML shell, fonts, favicon, Header/Footer, global CSS import.
- `src/styles/globals.css` — Tailwind layers + base body styles.

### Public assets (`public/`)

- `favicon.svg` — placeholder
- `robots.txt` — allow all; sitemap URL (update after deploy)
- `images/` — placeholder directory for future images

### Config

- `astro.config.mjs` — `site` URL (placeholder), Tailwind + sitemap integrations.
- `tailwind.config.mjs` — `accent`, `font-heading`, `font-body` tokens.

## Local development (macOS)

### Prerequisites

- **Node.js** and **npm** (Node install includes npm).
- On a fresh Mac, `npm` / `brew` may be missing until installed.

### Toolchain setup (documented from this project)

If `npm` or `brew` is not found:

1. **Install Homebrew** (if needed):

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Add Homebrew to PATH** (Apple Silicon; run what the installer prints):

   ```bash
   echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
   eval "$(/opt/homebrew/bin/brew shellenv)"
   brew -v
   ```

3. **Install Node** (includes npm):

   ```bash
   brew install node
   node -v   # e.g. v26.x
   npm -v    # e.g. 11.x
   ```

4. **Project install & dev** (from repo root):

   ```bash
   cd /Users/prashant/Documents/vibe-portfolio-site
   npm install    # first run: ~30s–few minutes
   npm run dev    # starts in seconds after install
   ```

   Open the URL Astro prints (usually `http://localhost:4321`). Stop dev server with `Ctrl+C`.

### Timing expectations

- First `npm install`: typically 30 seconds to a few minutes depending on network.
- `npm run dev`: a few seconds after dependencies exist.
- Run `npm install` and `npm run dev` as **separate commands** (or on separate lines), not pasted as one word.

### Verified environment (May 2026)

- Homebrew installed under `/opt/homebrew`
- Node `v26.0.0`, npm `11.12.1`
- Dev server successfully served `/`, `/about`, `/projects`

## Placeholder content policy

**Do not add real biographical or project content** unless the user explicitly provides it.

Placeholder areas to replace later:

- Hero headline and subtitle on home
- About paragraphs
- Project titles/descriptions in `projects.astro` (inline array) or a future `src/data/projects.ts`
- Newsletter CTA titles and descriptions (props on `NewsletterForm`)
- `site` in `astro.config.mjs`
- Sitemap URL in `public/robots.txt`
- Images under `public/images/`

Mark new placeholder copy clearly (e.g. prefix with "Placeholder:").

## Newsletter form

- Frontend only; no API, no env secrets required yet.
- When wiring a backend later, prefer updating `NewsletterForm.astro` only and document env vars here.

## SEO & essentials

- Per-page `<title>` and `<meta name="description">` in each page via `BaseLayout`.
- Sitemap generated at build time (`@astrojs/sitemap`).
- `public/robots.txt` points to sitemap; **must match** `site` in `astro.config.mjs` after deploy.

## Deployment (Cloudflare Pages)

1. Initialize git and push to GitHub/GitLab (repo was not a git repo at initial setup).
2. Cloudflare Dashboard → **Workers & Pages** → **Pages** → connect repo.
3. Build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Framework preset:** Astro (if offered)
4. After first deploy, update:
   - `site` in `astro.config.mjs`
   - `Sitemap:` line in `public/robots.txt`

See `README.md` for a shorter human-facing version of setup and deploy steps.

## Agent guidelines

When editing this repo:

1. **Keep Astro static-first** — avoid adding client JS unless required.
2. **Match existing design** — black/white/red, Khand/Switzer, minimal layout.
3. **Preserve newsletter CTA prominence** on home, about, and projects.
4. **Stay scoped** — no drive-by refactors; no new markdown files unless asked.
5. **Accessibility** — semantic HTML, labels on form fields, `aria-current` on active nav.
6. **Mobile responsive** — use existing Tailwind patterns (`flex-col` / `sm:flex-row`, grid breakpoints).
7. **Do not commit** unless the user explicitly asks.
8. **Do not commit** `.env` or secrets.

### Common tasks

| Task | Where to edit |
|------|----------------|
| Home hero / intro | `src/pages/index.astro` |
| About copy | `src/pages/about.astro` |
| Projects list | `src/pages/projects.astro` (or extract to `src/data/projects.ts`) |
| Newsletter copy/styling | `src/components/NewsletterForm.astro` |
| Nav / branding | `src/components/Header.astro` |
| Global colors/fonts | `tailwind.config.mjs`, `src/styles/globals.css` |
| Production URL | `astro.config.mjs`, `public/robots.txt` |

## Repository state notes

- Dependencies: `npm install` has been run; `node_modules/` and `package-lock.json` exist locally.
- Git: initialize with `git init` when ready to deploy via Cloudflare Pages.
- `.gitignore` excludes `node_modules`, `dist`, `.astro`.

## Related files

- `README.md` — setup and Cloudflare deploy (user-facing)
- `package.json` — dependencies and scripts
- `astro.config.mjs` — Astro site URL and integrations
