import { pages, site } from "@/content/site"
import { Landing } from "@/components/landing/Landing"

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

/** cue-point.se: the landing page. The main site is at /explore/. */
export default function LandingPage() {
    return (
        <>
            {/* old links like cue-point.se/#team go to that section on the main page */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `if (location.hash.length > 1) location.replace("${pages.explore}" + location.hash)`,
                }}
            />
            <Landing />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </>
    )
}
