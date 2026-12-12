import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';

const CONTENT_SECURITY_POLICY =
  `default-src 'self'; script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-src 'self' https://www.google.com https://maps.google.com https://docs.google.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://docs.google.com; base-uri 'self'; form-action 'self' https://docs.google.com; frame-ancestors 'self';`;

const nextConfig: NextConfig = {
  allowedDevOrigins: ['10.198.206.83', '10.61.140.10'],
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
        ],
      },
      {
        source: '/design',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/3d-lab',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/assets/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/brands/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/ads.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/cctv', destination: '/cctv-security', permanent: true },
      { source: '/cctv.html', destination: '/cctv-security', permanent: true },
      { source: '/networking', destination: '/network-infrastructure', permanent: true },
      { source: '/networking.html', destination: '/network-infrastructure', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/privacy.html', destination: '/privacy', permanent: true },
      { source: '/terms.html', destination: '/terms', permanent: true },
      { source: '/search', destination: '/services', permanent: true },
      { source: '/search.html', destination: '/services', permanent: true },
      { source: '/blog.html', destination: '/blog', permanent: true },
      { source: '/blog/index.html', destination: '/blog', permanent: true },
      {
        source: '/blog/how-many-cctv-cameras-home-shop-silchar.html',
        destination: '/blog/how-many-cctv-cameras-home-shop-silchar',
        permanent: true,
      },
      {
        source: '/blog/hikvision-vs-dahua-vs-cp-plus-assam.html',
        destination: '/blog/hikvision-vs-dahua-vs-cp-plus-assam',
        permanent: true,
      },
      {
        source: '/blog/why-office-wifi-drops-vlan-access-points.html',
        destination: '/blog/why-office-wifi-drops-vlan-access-points',
        permanent: true,
      },
      {
        source: '/blog/what-to-check-before-signing-amc-barak-valley.html',
        destination: '/blog/what-to-check-before-signing-amc-barak-valley',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
