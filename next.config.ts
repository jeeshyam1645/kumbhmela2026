import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://accounts.google.com",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://www.google.com https://google.com https://www.doubleclick.net https://*.doubleclick.net https://*.google.com https://*.google-analytics.com https://*.googleadservices.com https://*.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com https://images.unsplash.com https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://www.google.com https://google.com https://www.doubleclick.net https://*.doubleclick.net https://*.google.com https://*.google-analytics.com https://*.googleadservices.com https://*.googletagmanager.com",
  "media-src 'self' blob: https://res.cloudinary.com",
  "font-src 'self'",
  "connect-src 'self' https://challenges.cloudflare.com https://api.cloudinary.com https://accounts.google.com https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://www.google.com https://google.com https://www.doubleclick.net https://*.doubleclick.net https://*.google.com https://*.google-analytics.com https://*.googleadservices.com https://*.googletagmanager.com",
  "frame-src https://challenges.cloudflare.com https://accounts.google.com",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/api/contact": ["./migrations/0001_create_enquiries.sql"],
    "/api/admin/enquiries": ["./migrations/0001_create_enquiries.sql"],
    "/api/admin/enquiries/[id]/handled": ["./migrations/0001_create_enquiries.sql"],
    "/admin/enquiries": ["./migrations/0001_create_enquiries.sql"],
  },
  async redirects() {
    return [
      { source: "/accommodation/dormitory", destination: "/accommodation/ep-tent", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
