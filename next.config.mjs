/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Pin Turbopack root to this project to avoid scanning parent folders
  turbopack: {
    root: new URL('.', import.meta.url).pathname,
  },
}

export default nextConfig
