const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredOrigin =
  process.env.SITE_URL || (vercelDomain && `https://${vercelDomain}`);

export const siteOrigin = configuredOrigin
  ? new URL(configuredOrigin).origin
  : undefined;
