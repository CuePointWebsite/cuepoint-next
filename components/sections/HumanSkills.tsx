import { humanSkills } from "@/content/site"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import styles from "./TwoColumn.module.css"

/** New section (not on the Framer site): why CuePoint matters now. */
export function HumanSkills() {
    return (
        <Section id="why-now" tone="purple" spacing="large" labelledBy="why-now-title" className={styles.onPurple}>
            <div className={styles.grid}>
                <div>
                    <Eyebrow tone="yellow">{humanSkills.label}</Eyebrow>
                    <Heading id="why-now-title">{humanSkills.title}</Heading>
                </div>
                <div className={`${styles.body} ${styles.bodyLarge}`}>
                    {humanSkills.text.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </div>
        </Section>
    )
}
