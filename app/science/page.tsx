import type { Metadata } from "next"
import { pages, research, site } from "@/content/site"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { Contact } from "@/components/sections/Contact"
import { Research } from "@/components/sections/Research"

export const metadata: Metadata = {
    title: `${research.label} – ${site.name}`,
    description: research.text[0],
    alternates: { canonical: pages.science },
    openGraph: { url: pages.science, title: `${research.label} – ${site.name}`, description: research.text[0] },
}

/** /science/: "The science behind the practice" on its own page. */
export default function SciencePage() {
    return (
        <>
            <a href="#main" className="skip-link">
                Skip to content
            </a>
            <Header />
            <main id="main">
                <Research first />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
