# Ayva

A landing page experiment built with Next.js 16, React 19 and TypeScript. The [home route](app/page.tsx) sets up a theme and Lenis scrolling through the [layout wrapper](components/layout/wrapper/index.tsx). The page has no campaign content yet.

## Run locally

Use Node.js 22 and Bun 1.3.5 to match CI.

```sh
bun install --frozen-lockfile
bun dev
```

The homepage runs without a CMS. When the optional Sanity example has no published articles, its build placeholder returns a 404. See the [integration notes](lib/integrations/README.md) for configuration.

## Check a production build

```sh
bun run build
bun run start
```

The [Lighthouse workflow](.github/workflows/lighthouse-to-slack.yml) builds the site on GitHub Actions, serves it on the runner and audits the homepage. Reports are available as workflow artifacts. No Vercel credentials are required. The audit covers the current scaffold, so scores will change once the page has content.

## Starter and license

Based on [Satūs](https://github.com/darkroomengineering/satus) by [darkroom.engineering](https://darkroom.engineering), under the MIT license. The [architecture guide](ARCHITECTURE.md), [route conventions](app/README.md) and [component reference](components/README.md) describe the upstream starter.
