import type { NextConfig } from "next";

// Only allow optimization of images served from our own origin.
// next/image is not currently used, but lock this down to avoid an open proxy.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://what-if-universe.com';
let siteHost = 'localhost';
try {
  siteHost = new URL(siteUrl).host;
} catch {
  siteHost = 'localhost';
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: siteHost,
      },
    ],
  },
  // Ensure strict trailing slash policy for SEO consistency
  trailingSlash: false,
  // Disable powered by header for security
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.what-if-universe.com' }],
        destination: 'https://what-if-universe.com/:path*',
        permanent: true,
      },
      {
        source: '/simulator/masters-usa',
        destination: '/simulator/masters-in-usa',
        permanent: true,
      },
      {
        source: '/simulator/masters-dubai',
        destination: '/simulator/masters-in-dubai',
        permanent: true,
      },
      {
        source: '/embed/masters-usa',
        destination: '/embed/masters-in-usa',
        permanent: true,
      },
      {
        source: '/embed/masters-dubai',
        destination: '/embed/masters-in-dubai',
        permanent: true,
      },
      {
        source: '/simulator/invest-50-daily',
        destination: '/simulator/invest-10-daily',
        permanent: true,
      },
      {
        source: '/simulator/invest-100-daily',
        destination: '/simulator/invest-10-daily',
        permanent: true,
      },
      {
        source: '/embed/invest-50-daily',
        destination: '/embed/invest-10-daily',
        permanent: true,
      },
      {
        source: '/embed/invest-100-daily',
        destination: '/embed/invest-10-daily',
        permanent: true,
      },
      {
        source: '/simulator/mba-roi',
        destination: '/simulator/get-mba',
        permanent: true,
      },
      {
        source: '/embed/mba-roi',
        destination: '/embed/get-mba',
        permanent: true,
      },
      {
        source: '/simulator/quit-sugar',
        destination: '/simulator/cut-sugar',
        permanent: true,
      },
      {
        source: '/embed/quit-sugar',
        destination: '/embed/cut-sugar',
        permanent: true,
      },
      {
        source: '/simulator/freelance-vs-salaried',
        destination: '/simulator/freelance-fulltime',
        permanent: true,
      },
      {
        source: '/embed/freelance-vs-salaried',
        destination: '/embed/freelance-fulltime',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
