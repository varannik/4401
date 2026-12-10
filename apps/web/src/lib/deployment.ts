/**
 * Which kind of deployment this build is: 'production', 'preview' or 'development'.
 *
 * Set NEXT_PUBLIC_APP_ENV on the host (AWS Amplify, or any other). Until the site
 * leaves Vercel, Vercel's own system variables are used as a fallback, so the
 * current deployment keeps working unchanged.
 *
 * NEXT_PUBLIC_* values are inlined at build time, so this is safe to import from
 * both server and client components.
 */
export const appEnv: string =
  process.env.NEXT_PUBLIC_APP_ENV ??
  process.env.NEXT_PUBLIC_VERCEL_ENV ??
  process.env.VERCEL_ENV ??
  'development';

/** True on preview deployments, where Sanity's visual editing overlays are enabled. */
export const isPreviewDeployment = appEnv === 'preview';
