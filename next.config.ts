import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/(.*)\\.(png|svg|ico|webp|avif|jpg|jpeg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/(llms\\.txt|site\\.webmanifest)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pixelcraftstudios.online" }],
        destination: "https://pixelcraftstudios.online/:path*",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/web-development", destination: "/", permanent: true },
      { source: "/web-design", destination: "/", permanent: true },
      {
        source: "/19-dollar-website",
        destination: "/affordable-website-design",
        permanent: true,
      },
      {
        source: "/starter-website",
        destination: "/affordable-website-design",
        permanent: true,
      },
      {
        source: "/cheap-website-design",
        destination: "/affordable-website-design",
        permanent: true,
      },
      { source: "/packages", destination: "/pricing", permanent: true },
      { source: "/seo", destination: "/seo-service", permanent: true },
      { source: "/seo-service.html", destination: "/seo-service", permanent: true },
      {
        source: "/digital-marketing-service",
        destination: "/digital-marketing",
        permanent: true,
      },
      {
        source: "/digital-marketing.html",
        destination: "/digital-marketing",
        permanent: true,
      },
      {
        source: "/mobile-apps",
        destination: "/mobile-app-development",
        permanent: true,
      },
      {
        source: "/mobile-app-development.html",
        destination: "/mobile-app-development",
        permanent: true,
      },
      { source: "/guides", destination: "/blog", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      {
        source: "/privacy-policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
