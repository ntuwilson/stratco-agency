export const SITE_URL = 'https://stratcoug.com';

export const SITE_NAME = 'Stratco';

export const SITE_TITLE =
  'Stratco — Strategy, film and live production in Kampala';

export const SITE_DESCRIPTION =
  'One team from the brief to the live room. Campaigns, documentary films and national events planned, built and run in-house in Kampala.';

export const OG_IMAGE = '/og.jpg';

/**
 * The review copy (built on Vercel, which always sets VERCEL=1) turns off
 * analytics and asks search engines not to index it. The live site builds on
 * GitHub Actions, where neither is set. NEXT_PUBLIC_SITE_ENV=staging forces it.
 * Read at build time only (layout metadata, robots, the Analytics server component).
 */
export const IS_STAGING =
  process.env.VERCEL === '1' || process.env.NEXT_PUBLIC_SITE_ENV === 'staging';
