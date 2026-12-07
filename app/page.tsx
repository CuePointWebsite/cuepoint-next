import { site } from "@/content/site"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { Quest, TryExperienceLink } from "@/components/quest/Quest"
import { About } from "@/components/sections/About"
import { Action } from "@/components/sections/Action"
import { Contact } from "@/components/sections/Contact"
import { Difference } from "@/components/sections/Difference"
import { Hero } from "@/components/sections/Hero"
import { HumanSkills } from "@/components/sections/HumanSkills"
import { Research } from "@/components/sections/Research"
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

/**
 * The one-page website. To change the ORDER of sections, move the lines below.
 * To change TEXT, edit content/site.ts.
 */
export default function Home() {
    return (
        <>
            <a href="#main" className="skip-link">
                Skip to content
            </a>
            <Quest />
            <Header />
            <main id="main">
                <Hero />
                <Action />
                <About />
                <HumanSkills />
                <Team />
                <WhyItWorks />
                <Research />
                <Difference />
                <Topics />
                <ScienceWeek />
                <Partners />
                <Contact />
            </main>
            <Footer />
            <div style={{ textAlign: "center", padding: "0 0 24px" }}>
                <TryExperienceLink />
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </>
    )
}
