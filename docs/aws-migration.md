# Moving the website from Vercel to AWS Amplify

Runbook for moving `apps/web` (the public site at 4401.earth) from Vercel to AWS. Sanity stays as the CMS; only the hosting changes.

## Decisions

| Topic | Decision | Why |
|---|---|---|
| AWS product | **AWS Amplify** (the current product, CLI `aws amplifygen3`), not classic Amplify Hosting | AWS recommends it for new deployments, and it supports on-demand revalidation. The site depends on that: Sanity's webhook calls `/api/revalidate`, which calls `revalidateTag`. Classic Amplify Hosting doesn't support it. |
| Next.js version | **15.5.x** (done in this branch) | Amplify requires Next.js 15.5.15 or later; the build fails below that. On 15.5.15–16.1, Amplify expires tagged pages immediately on `revalidateTag`, matching today's behaviour on Vercel. |
| CMS | Keep Sanity, staying on Sanity v3 (3.99) | Avoids changing the editors' tools during the move. |
| Region | **eu-west-2 (London)** | Vercel serves the site from Frankfurt, but Amplify's server-side rendering isn't offered there. London is one of the closest regions that support it. |

## What this branch already changes

All changes still work on Vercel, so the branch can be merged and deployed there before the move.

- **Hosting-neutral preview flag:** `src/lib/deployment.ts` reads `NEXT_PUBLIC_APP_ENV` and falls back to Vercel's variables. It replaces direct `VERCEL_ENV` checks.
- **Vercel Speed Insights:** only rendered when running on Vercel.
- **Upgrade:** Next.js 14.2 → 15.5, React 18 → 19, Sanity 3.42 → 3.99, plus the matching libraries (`next-sanity` 9, `@sanity/client` 7, `resend` 4, `@react-email/components` 0.5). Pages now use Next.js 15's async `params`, `searchParams` and `draftMode()`.
- **Contact form:** the route creates its email client per request, so builds no longer need `RESEND_API_KEY`.
- **`apps/web/.env.example`:** lists every environment variable.
- **`turbo.json`:** lists the new variables. The unused `NEXT_PUBLIC_SANITY_API_TOKEN` was removed from it.

## Prerequisites

- AWS account access with permission to create Amplify apps, and the AWS CLI with the `amplifygen3` commands.
- Admin access to the GitHub repo `44-01-Earth/4401`, to connect it to Amplify.
- Admin access to the Sanity project, for API tokens, CORS origins and webhooks.
- Access to the domain's DNS at GoDaddy.
- Read access to the Vercel project's environment variables.

## Step 1: Create the Amplify app

From the repo root:

```sh
aws amplifygen3 create --name 4401-web --git . --filter apps/web --region eu-west-2
```

This writes `amplify.jsonc` at the repo root. It picks pnpm from the lockfile and sets the Next.js adapter as the build command. Commit that file.

The repo pins pnpm 8.9.0 (`packageManager` in `package.json`, lockfile format v6). If the first Amplify build fails at the install step, upgrade pnpm (see Known risks).

## Step 2: Environment variables and secrets

Amplify exposes variables to server code at runtime, so no `.env.production` step is needed. Values marked as secrets are stored in AWS Systems Manager Parameter Store. Commands without `--env` apply to the `preview` environment.

Create a **new** Sanity read token for AWS (Viewer role). Don't reuse Vercel's; separate tokens mean Vercel's can be revoked after the move.

```sh
# production
aws amplifygen3 var set NEXT_PUBLIC_SANITY_PROJECT_ID <project-id>  --env production
aws amplifygen3 var set NEXT_PUBLIC_SANITY_DATASET    production    --env production
aws amplifygen3 var set NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN <token>     --env production
aws amplifygen3 var set NEXT_PUBLIC_APP_ENV           production    --env production
aws amplifygen3 var set SANITY_API_READ_TOKEN    --secret --env production
aws amplifygen3 var set SANITY_REVALIDATE_SECRET --secret --env production
aws amplifygen3 var set RESEND_API_KEY           --secret --env production

# preview: the same, but with NEXT_PUBLIC_APP_ENV=preview to enable Sanity's visual editing overlays
```

Do **not** copy these from Vercel:
- `VERCEL_*` and `NEXT_PUBLIC_VERCEL_*`, which are Vercel's own system variables.
- `NEXT_PUBLIC_SANITY_API_TOKEN`. No code uses it, and anything named `NEXT_PUBLIC_` ends up in browser JavaScript once code reads it. If it exists in Vercel, check whether it's a real token and revoke it in Sanity.

All variables in one environment must total under 4 KB. Changes take effect on the next deployment.

## Step 3: Point Sanity at the new deployment

In sanity.io/manage → API:

1. **CORS origins:** add the Amplify default domain (`https://<env>.<app-id>.amplifyapp.com`) with **Allow credentials** on. The embedded Studio at `/studio` needs this.
2. **Webhook:** check the URL of the existing revalidation webhook.
   - If it's `https://www.4401.earth/api/revalidate`, it follows the DNS change automatically.
   - If it points at a `*.vercel.app` URL, change it to the real domain at cutover.
   - For testing before cutover, add a second webhook to the Amplify URL, using the same secret as the `preview` environment.

## Step 4: Test on the Amplify URL before touching DNS

- [ ] Home `/`, Arabic `/ar`, a content page, `/blog` (pagination and category filter), and a blog post.
- [ ] Images load (`next/image` from `cdn.sanity.io`).
- [ ] The middleware redirects locales correctly.
- [ ] Unknown URLs show the 404 page.
- [ ] `/studio` loads and editors can sign in.
- [ ] **Publishing updates the page within seconds:** edit a page in Sanity, publish, reload. This proves the webhook and `revalidateTag` work on Amplify.
- [ ] **Draft preview (needs extra care):** Amplify leaves cookies out of its cache key. In the Studio's Presentation tool, check that unpublished drafts show in the preview. Then, in a private window without the draft cookie, check that the public page **never** shows draft content.
- [ ] The contact form sends an email to the right department inbox.
- [ ] The office-locations map renders.
- [ ] Google Tag Manager fires and the cookie banner works.

## Step 5: DNS cutover (GoDaddy)

Current records, as of 2026-12-10. **Change only the website records.** The rest run company email and the contact form.

| Record | Value | Purpose | Action |
|---|---|---|---|
| `4401.earth` A | `76.76.21.21` | Vercel; redirects to www | Replace (see below) |
| `www` CNAME | `cname.vercel-dns.com` | Vercel; the main site | Replace with Amplify's target |
| `4401.earth` MX | `4401-earth.mail.protection.outlook.com` | Microsoft 365 email | **Keep** |
| `4401.earth` TXT | SPF, Microsoft, Google, Carta and Foxit verification | Email and services | **Keep** |
| `send`, `resend._domainkey` | SES SPF and MX, DKIM key | Resend (contact form) | **Keep** |
| `_dmarc` TXT | DMARC policy | Email | **Keep** |

1. **The day before:** lower the `www` CNAME's TTL to 60 seconds. There are no CAA records today, so nothing blocks Amazon's certificates. If CAA records are added later, they must allow `amazon.com`.
2. **Add the domain in Amplify:** `aws amplifygen3 domain add www.4401.earth --env production`. Add the records Amplify prints at GoDaddy, then watch for it to go active:
   `aws amplifygen3 domain verify www.4401.earth --watch --timeout 30m`
3. **Switch `www`:** replace the `www` CNAME with the routing record Amplify prints. AWS reports about 1.5 minutes of downtime per hostname, so do it in a quiet period.
4. **Root domain (`4401.earth`):** Amplify needs an ALIAS or CNAME-flattening record at the root, and GoDaddy's DNS doesn't offer one. Two options:
   - **At cutover (simplest):** use GoDaddy domain forwarding, `4401.earth` → `https://www.4401.earth` (301). Confirm it works over **https** before relying on it.
   - **Later (cleaner):** move DNS hosting to Route 53, which supports ALIAS records, keeping GoDaddy as registrar. Copy **every** record in the table first, or company email will break.

## Rollback

Keep the Vercel project running, unchanged, for at least two weeks after cutover. To roll back, point the `www` CNAME back to `cname.vercel-dns.com` (and the root back to `76.76.21.21` if changed). With a 60-second TTL this takes effect within minutes. AWS's own guidance expects 5–7 minutes of downtime.

## After the move is stable

- [ ] Remove `@vercel/speed-insights` and its line in `src/app/(website)/[locale]/layout.tsx`.
- [ ] Remove the Vercel fallbacks in `src/lib/deployment.ts`, and `VERCEL` / `VERCEL_ENV` / `NEXT_PUBLIC_VERCEL_ENV` from `turbo.json`.
- [ ] Set up CloudWatch alarms for 5xx errors and latency.
- [ ] Revoke Vercel's Sanity token, remove the Vercel project, and raise the DNS TTL again.

## Known risks and follow-ups

- **pnpm 8:** the lockfile is pnpm 8 format (v6). If Amplify's install step rejects it, upgrade `packageManager` to a current pnpm and regenerate the lockfile. pnpm 10 skips dependencies' install scripts by default, so check the build output for packages that need `onlyBuiltDependencies`.
- **Node.js 24:** Amplify always builds on Node 24 (it can't be pinned). The local verification ran on Node 24.
- **Next.js 16.2 is AWS's recommended version.** Upgrading means moving to Sanity v5+ and `next-sanity` 11+, which is a bigger change for the Studio. On 16.2+, `revalidateTag(tag, 'max')` serves stale pages while refreshing in the background. To keep today's immediate refresh, use `revalidateTag(tag, { expire: 0 })` in `src/app/api/revalidate/route.ts`.
- **Middleware:** below Next.js 16.2, Amplify runs `middleware.ts` on the edge runtime. The i18n middleware here is edge-compatible, but test the locale redirects (Step 4).
- **Amplify limits that apply:** 60 s server timeout, 6 MB request body, 10 MB cached page, 128 cache tags per response, 1-hour build limit.
- **`apps/docs` (Storybook):** stays on Next.js 14 / React 18. It isn't part of this deployment.

## References

- [Amplify vs classic Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/amplify-gen3-vs-amplify-hosting.html)
- [Supported Next.js versions](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-amplify-support.html) and [features](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-supported-features.html)
- [Migration steps](https://docs.aws.amazon.com/amplify/latest/userguide/migrate-app.html) and [custom domains](https://docs.aws.amazon.com/amplify/latest/userguide/migrate-custom-domain.html)
- [Environment variables](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-environment-variables.html) and [quotas](https://docs.aws.amazon.com/amplify/latest/userguide/quotas-chapter.html)
