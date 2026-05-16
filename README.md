# Pete McPherson Portfolio (Astro + Tailwind)

Minimal, placeholder-first portfolio website scaffold for Pete McPherson.

## Tech Stack

- Astro (static site generation)
- Tailwind CSS
- `@astrojs/sitemap` for sitemap generation
- Cloudflare Pages-ready static output

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build locally:

```bash
npm run preview
```

## Placeholder Content

All content in `src/pages` and components is placeholder text that should be replaced later:

- Hero messaging
- About copy
- Project titles/descriptions
- Newsletter CTA text
- Links and images

## Cloudflare Pages Deployment

1. Push this project to a Git repository (GitHub/GitLab).
2. In Cloudflare Dashboard, go to **Workers & Pages** -> **Create application** -> **Pages**.
3. Connect your Git repository.
4. Use these build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Deploy.
6. After first deploy, update:
   - `site` in `astro.config.mjs`
   - sitemap URL in `public/robots.txt`
   with your real Cloudflare Pages domain (or custom domain).

## File Structure

```text
src/
  pages/
    index.astro
    about.astro
    projects.astro
  components/
    Header.astro
    Footer.astro
    NewsletterForm.astro
    ProjectCard.astro
  styles/
    globals.css
public/
  images/
  favicon.svg
  robots.txt
```
