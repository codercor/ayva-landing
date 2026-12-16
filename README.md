# Ayva landing page scaffold

An early landing page experiment based on [Satūs](https://github.com/darkroomengineering/satus) by darkroom.engineering. The [home route](app/page.tsx) mounts the [layout wrapper](components/layout/wrapper/index.tsx) with a theme and Lenis scrolling. This snapshot contains the starter structure, with the page content still to be built.

## Local development

```sh
bun install
bun dev
```

The project uses Next.js, React and TypeScript. See [ARCHITECTURE.md](ARCHITECTURE.md) for the starter conventions.

## Upstream starter reference

The following notes describe Satūs and its optional integrations. Availability in the template does not imply that Ayva uses each service.

## Tech Stack

| Category | Technologies |
|----------|--------------|
| Framework | Next.js 16, React 19.2, TypeScript |
| Styling | Tailwind CSS v4, CSS Modules |
| Optional | React Three Fiber, GSAP, Sanity, Shopify, HubSpot |
| Tooling | Bun, Biome, Turbopack |

## Project Structure

```
app/                    # Next.js pages and routes
components/             # UI components
lib/                    # Everything non-UI
  ├── hooks/           # Custom React hooks
  ├── integrations/    # Third-party services
  ├── styles/          # CSS & Tailwind
  ├── webgl/           # 3D graphics (optional)
  └── dev/             # Debug tools (optional)
```

> **Mental model:** UI → `components/`, everything else → `lib/`

## Documentation

| Area | Documentation |
|------|---------------|
| Architecture | [ARCHITECTURE.md](ARCHITECTURE.md) — Key decisions & patterns |
| App Router | [app/README.md](app/README.md) — Pages, layouts, routing |
| Components | [components/README.md](components/README.md) — UI reference |
| Library | [lib/README.md](lib/README.md) — Hooks, utils, integrations |
| Integrations | [lib/integrations/README.md](lib/integrations/README.md) — Sanity, Shopify, etc. |

## Scripts

```bash
bun dev              # Development server
bun build            # Production build
bun lint             # Biome linter
bun run generate     # Generate pages/components
bun run setup:project  # Configure integrations
```

## Key Conventions

- **Images**: Use `~/components/ui/image` (never `next/image` directly)
- **Links**: Use `~/components/ui/link` (auto-handles external links)
- **CSS Modules**: Import as `s` → `import s from './component.module.css'`
- **Debug Tools**: Toggle with `Cmd/Ctrl + O`

## Deployment

```bash
vercel
```

**Required GitHub Secret**: `VERCEL_TOKEN` for Lighthouse CI workflow.

See [ARCHITECTURE.md](ARCHITECTURE.md) for deployment checklist and cache strategies.

## License

MIT — Built by [darkroom.engineering](https://darkroom.engineering)
