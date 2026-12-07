import { scienceWeek } from "@/content/site"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import { YouTubeFacade } from "@/components/media/YouTubeFacade"
import styles from "./ScienceWeek.module.css"

export function ScienceWeek() {
    return (
        <Section id="berlin-science-week" tone="yellowSoft" spacing="large" labelledBy="bsw-title">
            <Eyebrow tone="peach">{scienceWeek.label}</Eyebrow>
            <Heading id="bsw-title" className={styles.title}>
                {scienceWeek.title}
            </Heading>
            <YouTubeFacade id={scienceWeek.youtubeId} title={scienceWeek.videoTitle} poster={scienceWeek.poster} />
        </Section>
    )
}
