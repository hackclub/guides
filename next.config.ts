import type { NextConfig } from "next";

const workshops = "https://workshops.hackclub.com";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: "/", destination: workshops + "/", permanent: true },
      { source: "/guides", destination: workshops + "/", permanent: true },
      {
        source: "/api/guides",
        destination: workshops + "/api/v1/guides.json",
        permanent: true,
      },
      {
        source: "/:prefix(guide|guides)?/:slug([a-z0-9-]+)",
        destination: workshops + "/guides/:slug/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
