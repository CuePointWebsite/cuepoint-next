import type { NextConfig } from "next"

// The site is exported as plain HTML/CSS/JS files ("static export"),
// so it can be hosted anywhere as plain files (we use Netlify).
const nextConfig: NextConfig = {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    reactStrictMode: true,
}

export default nextConfig
