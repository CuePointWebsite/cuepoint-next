import type { NextConfig } from "next"

// The site is exported as plain HTML/CSS/JS files ("static export"),
// because Strato web hosting serves files only and has no Node.js server.
const nextConfig: NextConfig = {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    reactStrictMode: true,
}

export default nextConfig
