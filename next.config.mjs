/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // No image API is used anywhere in this app (Section 7) — remote image
  // patterns are intentionally left empty.
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
