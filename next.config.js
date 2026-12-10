// Single source of truth for the GitHub Pages sub-path. Exposed to the browser
// bundle as NEXT_PUBLIC_BASE_PATH so <SiteImage> can prefix static asset URLs.
const basePath = '/ecce-website'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
}

module.exports = nextConfig
