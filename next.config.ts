import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Public pages are cached with "use cache" and refreshed when an admin saves.
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    serverActions: {
      // Frame uploads are capped at 4 MB in the app (Vercel allows 4.5 MB).
      bodySizeLimit: "4.5mb",
    },
  },
}

export default nextConfig
