import type { NextConfig } from "next";

// Old per-service pages that described custom, client-specific development.
// Spereon builds its own products, so these now point to Software Development.
const retiredServicePages = [
  "saas-product-development",
  "mobile-app-development",
  "hrms-development",
  "erp-development",
];

const nextConfig: NextConfig = {
  async redirects() {
    return retiredServicePages.map((slug) => ({
      source: `/services/${slug}`,
      destination: "/services/software-development",
      permanent: true,
    }));
  },
};

export default nextConfig;
