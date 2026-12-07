import type { Metadata } from "next"
import { Intro } from "@/components/intro/Intro"

// Work-in-progress page for the intro animation: only the animation, nothing else.
export const metadata: Metadata = {
    title: "Intro animation (work in progress)",
    robots: { index: false, follow: false },
}

export default function IntroPage() {
    return <Intro />
}
