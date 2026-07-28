/** @type {import('next').NextConfig} */

// Served at the domain root by default (Vercel, Netlify, `next start`, local
// preview). Only the aaravk.in deploy lives under a subpath, so that build opts
// in explicitly with BASE_PATH="/shruti". Defaulting this to '/shruti' breaks
// every root-hosted deploy: assets resolve to /shruti/_next/... and 404, which
// renders the page with no CSS and no hydration.
const basePath = process.env.BASE_PATH ?? '';

const nextConfig = {
  reactStrictMode: true,
  // Fully static site — prerender everything to ./out for any static/edge host.
  output: 'export',
  basePath,
  // Emit folder/index.html so subpaths resolve on plain static hosts.
  trailingSlash: true,
  // next/image optimization needs a server; disable for static export.
  images: { unoptimized: true },
  // The retired React Native source lives in /src and /*.expo-bak; keep it out
  // of the build. Type checking already excludes it via tsconfig.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
