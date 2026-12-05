# Rijul Raj V — Portfolio

A recruiter-focused portfolio for software engineering, applied AI/ML, research, and full-stack development.

## Technology

- Next.js 16 App Router, React 19, and TypeScript
- Redux Toolkit and React-Redux for interface state
- TanStack Query for curated public GitHub repositories
- Custom CSS with responsive and reduced-motion support
- REST API integration and Resend contact-form delivery (optional)

## Features

- Home, About, Experience, Contact, and Projects routes
- Nine project case studies with category filtering and search
- Structured research, skills, experience, credentials, and education content
- GitHub repository loading, error, and empty states
- Theme and accessible mobile navigation controls
- Side Rays on the home banner, with a shared subtle CSS ambient animation across other sections
- Contact form validation through `POST /api/contact`, with direct email as a fallback
- Sitemap, robots rules, canonical metadata, Open Graph tags, and Person structured data

## Local development

Requires Node.js 22.12 or later for the embedded Sanity Studio (the current workspace uses Node.js 24.21.0).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The scripts use Next.js 16's default Turbopack mode; the embedded Studio bundle fails the previous Webpack production build with this dependency combination.

## Configuration

`.env.local` is ignored by Git. Do not commit credentials.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GITHUB_USERNAME` | No | GitHub account used to retrieve the curated public repository list. Must not contain a secret. |
| `RESEND_API_KEY` | No | Server-only Resend key for contact-form email delivery. |
| `CONTACT_EMAIL` | No | Server-only recipient for contact-form submissions. |
| `RESEND_FROM_EMAIL` | No | Server-only verified sender address. |

Without the Resend settings, the form reports that delivery is unavailable and the direct email link remains available. Do not add private certificates, research drafts, or résumé variants to `public/`. Reference documents are kept in the ignored `private-reference/` directory.

The existing portfolio has no approved public résumé. The download action stays hidden until an approved general-purpose PDF is uploaded in the Sanity Résumé Management singleton and public download is enabled. `/resume.pdf` then redirects to that single active asset.

## Sanity CMS and embedded admin

The project includes an embedded Sanity Studio at `/admin`, public-only GROQ reads with a five-minute Next.js cache, and an authenticated `/api/revalidate` webhook. Bundled local content is used only when no Sanity project is configured; once configured, CMS errors fail closed instead of restoring deleted or unpublished local records. Draft documents are never queried by the public site. A connected dataset with no published documents is treated as intentionally empty. Project routes use request-time params so newly published slugs can render without a Vercel deployment.

The Studio uses Sanity's normal account authentication. Add only your account (and any explicitly trusted editors) as project members in Sanity. The Free plan currently includes public datasets, 20 seats, two permission roles (Administrator and Viewer), Studio hosting, and two GROQ webhooks; private datasets, editor roles, and scheduled drafts are Growth-only, so this implementation uses a public dataset, Sanity's included member authentication, ordinary draft/publish, and one webhook. See [Sanity plan details](https://www.sanity.io/pricing).

### First-time setup

1. Use the existing **Rijul Raj Portfolio** project (`9eqbh7ya`) and public `production` dataset in the [Sanity manage dashboard](https://www.sanity.io/manage). Do not create another project or dataset. Restrict project membership to your account.
2. `.env.local` contains `NEXT_PUBLIC_SANITY_PROJECT_ID=9eqbh7ya` and `NEXT_PUBLIC_SANITY_DATASET=production`. It is ignored by Git and has owner-only file permissions.
3. Add CORS origins in Sanity project settings, with credentials enabled for the embedded Studio: `http://localhost:3000` and `https://personal-portfolio-three-lime-59.vercel.app`. Add a specific Vercel preview origin only if you will log into Studio from that preview. The Studio needs credentialed CORS; public server-side reads do not expose a write token.
4. Start `npm run dev` and open `http://localhost:3000/admin`. Sign in with the Sanity account added as a project member.
5. For the one-time data migration, create a temporary Sanity write token in the project API settings and enter it locally as `SANITY_API_WRITE_TOKEN` in `.env.local`. First preview the source with `npm run migrate:sanity -- --dry-run`; this performs no network reads or writes. Then run `npm run migrate:sanity`. The script writes a mode-600 JSON snapshot of existing public portfolio documents to the ignored `.sanity-backups/` folder and uses stable IDs plus `createIfNotExists`, so reruns do not overwrite Studio edits. It migrates the nine projects, eight skill groups, 12 public logo paths, three experience entries, two research records, five approved certificates, two education entries, About, Profile, Contact, Site Settings, and a résumé singleton. It retains approved portfolio assets by reference; it never reads `private-reference/` or uploads local files. Revoke the temporary token in Sanity and remove it from `.env.local` after migration.
6. Use the generated `SANITY_REVALIDATE_SECRET` from `.env.local` in Vercel and in Sanity. Configure a webhook for dataset `production`: URL `https://personal-portfolio-three-lime-59.vercel.app/api/revalidate`, method `POST`, events Create/Update/Delete, filter `_type in ["profile", "about", "project", "skillCategory", "experience", "research", "certification", "education", "contact", "siteSettings", "resume"] && !(_id in path("drafts.**"))`, projection `{_type, _id, "slug": slug.current, "beforeSlug": before().slug.current}`, and the identical secret. Disable draft events in the webhook settings as well. `/api/revalidate` validates the Sanity signature before immediately expiring content tags and affected portfolio routes.
7. Add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `SANITY_REVALIDATE_SECRET` to the existing Vercel project's Production environment (and Preview only if desired), then deploy the code through your existing GitHub/Vercel flow. No paid domain, hosting, private dataset, or Growth feature is required. Do not set a public Sanity write token in Vercel.

After that initial deployment, publish ordinary document edits in `/admin`; the signed webhook refreshes pages without another Vercel deployment. For recovery, download/export the Sanity dataset from the project dashboard and keep the ignored local pre-migration snapshot in a secure local backup. Sanity Free does not include hosted dataset backups, so retain your own exports.

The Studio uses the bundled Structure tool and singleton documents for Profile, Contact, Website Settings, and Résumé. Sanity Studio is a peer runtime dependency of `next-sanity`, and Sanity ships its CLI in the same package, so npm's production audit includes CLI dependencies. Compatible overrides patch the transitive `@module-federation/dts-plugin`, `js-yaml`, `smol-toml`, `tar`, and `minimatch` packages. The overridden CLI packages were checked with the Sanity skills help command and a production build; `npm audit` and `npm audit --omit=dev` report zero vulnerabilities. Résumé download remains disabled until an approved general-purpose PDF is uploaded and explicitly enabled. Uploaded Sanity assets are public, so only upload approved material. The public project image allowlist is `cdn.sanity.io`; existing portrait, certification, research, and project images stay on their existing local public asset paths.

`@sanity/image-url` was evaluated but is not included: GROQ content queries resolve published image assets to CDN URLs, and the existing `next/image` components already provide the required optimization path.

### CMS implementation files

- `sanity.config.ts` and `sanity/schemaTypes/`: embedded Studio, editing groups, document schemas and validation.
- `sanity/lib/content.ts`: typed GROQ access, server caching, transformations, and static fallback.
- `scripts/migrate-to-sanity.ts`: repeatable, stable-ID initial migration with a pre-migration snapshot and no overwrite behavior.
- `app/api/revalidate/route.ts`: signed webhook validation and tag/path invalidation.

## Validation and production build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

See [animated backgrounds](docs/animated-backgrounds.md) for component placements, source links, and runtime behavior.

## Deployment

Deploy as a Next.js application on Vercel or another Node.js host. Set the optional GitHub and Resend variables in the host’s environment settings, then run `npm run build`. Confirm the contact delivery configuration and public résumé availability before publishing. Do not push or deploy this workspace without authorization.
