/** @type {import('next').NextConfig} */

// The site is published under https://aaravk.in/shruti, so every asset and route
// is prefixed with /shruti. Override with BASE_PATH="" to build for the root.
const basePath = process.env.BASE_PATH ?? '/shruti';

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
