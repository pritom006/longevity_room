import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Addresses from the earlier version of the site, sent to their new homes.
  async redirects() {
    return [
      { source: "/wellness", destination: "/services", permanent: true },
      { source: "/medical", destination: "/services", permanent: true },
      { source: "/blood-testing", destination: "/services", permanent: true },
      { source: "/treatments/sauna", destination: "/treatments/infrared-sauna", permanent: true },
      { source: "/treatments/ice-bath", destination: "/treatments/cold-plunge", permanent: true },
      { source: "/treatments/doctor-consultation", destination: "/services", permanent: true },
      { source: "/treatments/longevity-assessment", destination: "/services", permanent: true },
      { source: "/treatments/medical-screening", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
