import { topics } from "@/content/site"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import { TopicAccordion } from "@/components/topics/TopicAccordion"
import styles from "./Topics.module.css"

// id "spotlights": the "Spotlights" link and "Explore our workshops" scroll here (as on the Framer site)
export function Topics() {
    return (
        <Section id="spotlights" tone="cream" rounded={false} labelledBy="topics-title">
            <Heading id="topics-title" size="sectionTight">
                {topics.title}
            </Heading>
            <div className={styles.grid}>
                {topics.items.map((t) => (
                    <TopicAccordion key={t.title} number={t.number} title={t.title} text={t.text} color={t.color} />
                ))}
            </div>
        </Section>
    )
}
