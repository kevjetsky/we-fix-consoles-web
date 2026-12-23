import type { NextConfig } from 'next';

// The Christmas look (components/Christmas.tsx) shows through New Year's Day.
// Checked when the site is built, so the next nightly publish takes it off.
const CHRISTMAS_ENDS = new Date('2027-01-02T00:00:00-06:00');

// A static export (out/), published to Cloudflare Pages. Security headers are in public/_headers.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  output: 'export',
  env: { CHRISTMAS: new Date() < CHRISTMAS_ENDS ? 'on' : '' },
  turbopack: {}, // Required: explicitly declare turbopack to avoid conflict with any webpack remnants
};

export default nextConfig;
