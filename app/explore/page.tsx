import type { Metadata } from "next"
import { pages, site } from "@/content/site"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { About } from "@/components/sections/About"
import { Action } from "@/components/sections/Action"
import { Contact } from "@/components/sections/Contact"
import { Hero } from "@/components/sections/Hero"
import { Partners } from "@/components/sections/Partners"
import { ScienceWeek } from "@/components/sections/ScienceWeek"
import { Team } from "@/components/sections/Team"
import { Topics } from "@/components/sections/Topics"
import { WhyItWorks } from "@/components/sections/WhyItWorks"

// Structured data so search engines know who CuePoint is.
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    logo: `${site.url}/icons/icon-512.png`,
    description: site.description,
}

export const metadata: Metadata = {
    alternates: { canonical: pages.explore },
    openGraph: { url: pages.explore },
}

/**
 * The main page (/explore/). To change the ORDER of sections, move the lines below.
 * To change TEXT, edit content/site.ts.
 */
export default function ExplorePage() {
    return (
        <>
            <a href="#main" className="skip-link">
                Skip to content
            </a>
            <Header />
            <main id="main">
                <Hero />
                <Action />
                <About />
                <Team />
                <WhyItWorks />
                <Topics />
                <ScienceWeek />
                <Partners />
                <Contact />
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </>
    )
}
