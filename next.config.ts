import type { NextConfig } from "next";

// Public host of the Vercel Blob store that holds site images. Derived from the store id inside
// BLOB_READ_WRITE_TOKEN ("vercel_blob_rw_<storeId>_<secret>"); BLOB_PUBLIC_BASE_URL overrides it.
const blobBaseUrl = (() => {
  if (process.env.BLOB_PUBLIC_BASE_URL) return process.env.BLOB_PUBLIC_BASE_URL.replace(/\/$/, "");
  const storeId = process.env.BLOB_READ_WRITE_TOKEN?.split("_")[3];
  return storeId ? `https://${storeId.toLowerCase()}.public.blob.vercel-storage.com` : null;
})();

const nextConfig: NextConfig = {
  // Images in Blob are served under our own domain: www.dosteen.com/images/<alt-text>.webp
  // (PDFs likewise: /documents/<title>.pdf; videos are redirected instead, see redirects())
  async rewrites() {
    if (!blobBaseUrl) return [];
    return [
      { source: "/images/:file", destination: `${blobBaseUrl}/images/:file` },
      { source: "/documents/:file", destination: `${blobBaseUrl}/documents/:file` },
    ];
  },
  async headers() {
    return [
      {
        source: "/documents/:file",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, s-maxage=31536000, immutable" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/images/:file",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, s-maxage=31536000, immutable" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Uploaded SVGs are served from our origin; stop them running scripts if opened directly.
          { key: "Content-Security-Policy", value: "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox" },
        ],
      },
    ];
  },
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    dangerouslyAllowSVG: true,
    // Open images in the browser ("Open image in new tab") instead of downloading them.
    contentDispositionType: "inline",
    // Required with inline + SVG: blocks any script inside an SVG opened directly.
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dl.dropboxusercontent.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  async redirects() {
    return [
      // --- Videos: www.dosteen.com/videos/<title>.mp4 -> Blob ---
      // Redirected, not proxied: browsers load video in byte ranges, and the CDN would cache the
      // first range response and serve that slice to every later request, breaking playback.
      ...(blobBaseUrl ? [{ source: "/videos/:file", destination: `${blobBaseUrl}/videos/:file`, permanent: false }] : []),

      // --- General page redirects ---
      {
        source: "/commercial",
        destination: "/solutions/commercial",
        permanent: true,
      },
      {
        source: "/residential",
        destination: "/solutions/residential",
        permanent: true,
      },
      {
        source: "/projects-engineered",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/reach-us",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/book-online",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/copy-of-industrial",
        destination: "/solutions/industrial",
        permanent: true,
      },
      {
        source: "/copy-of-commerical-test",
        destination: "/solutions/commercial",
        permanent: true,
      },
      {
        source: "/copy-of-force-entry",
        destination: "/solutions/vault-doors",
        permanent: true,
      },
      {
        source: "/copy-of-made-in-oman",
        destination: "/",
        permanent: true,
      },
      {
        source: "/copy-of-residential",
        destination: "/solutions/architectural-shades",
        permanent: true,
      },
      {
        source: "/innovative-architectural-shading-systems-in-oman",
        destination: "/solutions/architectural-shades",
        permanent: true,
      },

      // --- /residential/* legacy paths ---
      {
        source: "/residential/shutters",
        destination: "/solutions/garage-doors",
        permanent: true,
      },
      {
        source: "/residential/architectural-shades",
        destination: "/solutions/architectural-shades",
        permanent: true,
      },
      {
        source: "/residential/garage-doors",
        destination: "/solutions/garage-doors",
        permanent: true,
      },
      {
        source: "/residential/garbage-linen-chutes",
        destination: "/solutions/garbage-linen-chutes",
        permanent: true,
      },
      {
        source: "/residential/retractable-pool-covers",
        destination: "/solutions/retractable-pool-covers",
        permanent: true,
      },
      {
        source: "/residential/flood-barriers-for-homes",
        destination: "/solutions/flood-barriers",
        permanent: true,
      },
      {
        source: "/residential/multi-parking-solutions",
        destination: "/solutions/multi-parking-systems",
        permanent: true,
      },
      {
        source: "/residential/bespoke-steel-gates",
        destination: "/solutions/bespoke-steel-gates",
        permanent: true,
      },
      {
        source: "/residential/fly-mesh-insect-screens",
        destination: "/solutions/fly-mesh-insect-screens",
        permanent: true,
      },
      {
        source: "/residential/copy-of-innovative-architectural-shad",
        destination: "/solutions/architectural-shades",
        permanent: true,
      },

      // --- /solutions/* single-segment legacy/slug redirects ---
      {
        source: "/solutions/government-facilities",
        destination: "/solutions/government-building-systems",
        permanent: true,
      },
      {
        source: "/solutions/government",
        destination: "/solutions/government-building-systems",
        permanent: true,
      },
      {
        source: "/solutions/industrial-facilities",
        destination: "/solutions/industrial-building-systems",
        permanent: true,
      },
      {
        source: "/solutions/commercial-buildings",
        destination: "/solutions/commercial-building-systems",
        permanent: true,
      },
      {
        source: "/solutions/residential-developments",
        destination: "/solutions/residential-building-systems",
        permanent: true,
      },
      {
        source: "/solutions/mantrap-security-doors",
        destination: "/solutions/mantrap-access-control",
        permanent: true,
      },
      {
        source: "/solutions/vault-door-solutions",
        destination: "/solutions/vault-doors",
        permanent: true,
      },
      {
        source: "/solutions/fire-protection-system",
        destination: "/solutions/fire-protection-systems",
        permanent: true,
      },
      {
        source: "/solutions/elegant-shutters-for-stylish-secure-living",
        destination: "/solutions/garage-doors",
        permanent: true,
      },
      {
        source: "/solutions/premium-residential-garage-doors-in-uae-oman",
        destination: "/solutions/garage-doors",
        permanent: true,
      },
      {
        source: "/solutions/retractable-pool-covers-for-year-round-protection",
        destination: "/solutions/retractable-pool-covers",
        permanent: true,
      },
      {
        source: "/solutions/insect-screens-fly-meshsolutions-for-healthy-living",
        destination: "/solutions/fly-mesh-insect-screens",
        permanent: true,
      },
      {
        source: "/solutions/garbage-linen-chutes-systems",
        destination: "/solutions/garbage-linen-chutes",
        permanent: true,
      },
      {
        source: "/solutions/space-saving-multi-parking-systems-for-homes-building",
        destination: "/solutions/multi-parking-systems",
        permanent: true,
      },
      {
        source: "/solutions/advanced-flood-barriers-for-homes-in-uae-oman",
        destination: "/solutions/flood-barriers",
        permanent: true,
      },
      {
        source: "/solutions/bespoke-steel-gates-for-youre-homes-in-uae-oman",
        destination: "/solutions/bespoke-steel-gates",
        permanent: true,
      },
      {
        source: "/solutions/security-shutters-for-government-high-security-facilities",
        destination: "/solutions/security-shutters",
        permanent: true,
      },
      {
        source: "/solutions/blast-doors-glass-windows-for-government-grade-protection",
        destination: "/solutions/blast-doors-windows",
        permanent: true,
      },

      // --- /solutions/<category>/<slug> specific overrides (must precede the wildcard below) ---
      {
        source: "/solutions/commercial/advanced-flood-barriers-for-homes-in-uae-oman",
        destination: "/solutions/flood-barriers",
        permanent: true,
      },
      {
        source: "/solutions/government/vault-door-solutions",
        destination: "/solutions/vault-doors",
        permanent: true,
      },
      {
        source: "/solutions/government/security-shutters-for-government-high-security-facilities",
        destination: "/solutions/security-shutters",
        permanent: true,
      },
      {
        source: "/solutions/government/mantrap-security-doors",
        destination: "/solutions/mantrap-access-control",
        permanent: true,
      },
      {
        source: "/solutions/residential/premium-residential-garage-doors-in-uae-oman",
        destination: "/solutions/garage-doors",
        permanent: true,
      },
      {
        source: "/solutions/commercial/bespoke-steel-gates-for-youre-homes-in-uae-oman",
        destination: "/solutions/bespoke-steel-gates",
        permanent: true,
      },
      {
        source: "/solutions/residential-building-systems",
        destination: "/solutions/residential-engineering-solutions",
        permanent: true,
      },
      {
        source: "/solutions/commercial-building-systems",
        destination: "/solutions/commercial-engineering-solutions",
        permanent: true,
      },
      {
        source: "/solutions/industrial-building-systems",
        destination: "/solutions/industrial-engineering-solutions",
        permanent: true,
      },
      {
        source: "/solutions/government-building-systems",
        destination: "/solutions/government-engineering-solutions",
        permanent: true,
      },
      {
        source: "/solutions/window-garage-shutters",
        destination: "/solutions/roller-shutters",
        permanent: true,
      },

      // --- /blog/* legacy paths ---
      {
        source: "/blog/solutions/government/blast-doors-glass-windows-for-government-grade-protection",
        destination: "/solutions/blast-doors-windows",
        permanent: true,
      },

      // --- Wildcard fallback: MUST stay last so specific rules above take priority ---
      {
        source: "/solutions/:id/:service",
        destination: "/solutions/:service",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;