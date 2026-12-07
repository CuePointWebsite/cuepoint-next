import type { Metadata, Viewport } from "next"
import { Inter, Libre_Caslon_Text, Playfair_Display } from "next/font/google"
import { site } from "@/content/site"
import "./globals.css"

// Fonts are downloaded at build time and served from our own domain
// (no requests to Google from visitors' browsers).
const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-inter",
    display: "swap",
})
const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-playfair",
    display: "swap",
})
const caslon = Libre_Caslon_Text({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-caslon",
    display: "swap",
})

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: "/",
        siteName: site.name,
        title: site.title,
        description: site.description,
        images: [{ url: site.ogImage, width: 1200, height: 675, alt: site.name }],
    },
    twitter: {
        card: "summary_large_image",
        title: site.title,
        description: site.description,
        images: [site.ogImage],
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icons/favicon-32.png", type: "image/png", sizes: "32x32" },
        ],
        apple: "/icons/apple-touch-icon.png",
    },
    robots: { index: true, follow: true, "max-image-preview": "large" },
}

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#fbf7f1",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable} ${caslon.variable}`}>
            <body>{children}</body>
        </html>
    )
}
