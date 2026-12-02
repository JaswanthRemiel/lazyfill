# lazyfill landing page

The public website for lazyfill: what it does, how it works, and links to the repository and the setup guide. It is a
small standalone Next.js (App Router) and Tailwind project, separate from the extension, with its own `package.json`.
The page is prerendered as static HTML at build time; screenshots are served through `next/image`, so visitors get
resized AVIF or WebP versions.

## Work on it locally

```sh
cd site
npm install
npm run dev        # http://localhost:3000
npm run build      # production build into site/.next
npm start          # serve the production build
npm run typecheck  # TypeScript only
```

Content lives in [`app/page.tsx`](app/page.tsx). The privacy policy and terms are served at `/privacy` and `/terms`
from [`app/privacy/page.tsx`](app/privacy/page.tsx) and [`app/terms/page.tsx`](app/terms/page.tsx), which share the
layout in [`components/LegalPage.tsx`](components/LegalPage.tsx). The extension links to these two pages (`LEGAL` in
`src/shared/tracker.ts` in the repository root), so keep their paths stable. Title, description and social preview metadata are in
[`app/layout.tsx`](app/layout.tsx), and styles and colour tokens in [`app/globals.css`](app/globals.css). Screenshots are in [`public/screenshots`](public/screenshots); they are
copies of the ones in `docs/screenshots`, so refresh them here when those change (`npm run screenshots` in the repository
root regenerates the originals). Colours match the extension's design tokens and follow the visitor's light or dark
system setting.

## How deployment works

Cloudflare Workers Builds builds and deploys the site straight from GitHub, using the OpenNext adapter
([`wrangler.jsonc`](wrangler.jsonc), [`open-next.config.ts`](open-next.config.ts)). No GitHub Actions workflow and no
secrets are involved.

- A push to `main` that changes something under `site/` is deployed to production.
- Other branches get a preview version when **Non-production branch builds** is on.
- Commits outside `site/` are skipped by the build watch path `site/*`.

The CI workflow also builds the site on every pull request, so a broken page is caught before it reaches `main`.

## One-time setup

1. In the Cloudflare dashboard choose **Workers & Pages, Create, Import a repository** and pick this repository.
2. Name the Worker `lazyfill` (it must match `name` in `wrangler.jsonc`) and set the **Root directory** to `site`.
3. Build command: `npx opennextjs-cloudflare build`. Deploy command: `npx opennextjs-cloudflare deploy`.
4. Under **Settings, Build, Build watch paths**, include `site/*`.
5. Under **Settings, Domains & Routes**, add the custom domain `lazyfill.remiel.in`.

To try the Workers build locally, run `npm run preview`.

## Troubleshooting

| Problem | Fix |
|---|---|
| The build cannot find `package.json` or `next` | The Worker's **Root directory** must be `site`. |
| `Service binding 'WORKER_SELF_REFERENCE' references Worker ... which was not found` | The Worker's name in Cloudflare, `name` and `services[0].service` in `wrangler.jsonc` must all be the same. |
| Social previews show the wrong address | Set `NEXT_PUBLIC_SITE_URL` as a build variable and redeploy. |
