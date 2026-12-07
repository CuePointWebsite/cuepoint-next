import { difference } from "@/content/site"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import styles from "./Difference.module.css"

/** New section (not on the Framer site): what makes CuePoint different. */
export function Difference() {
    return (
        <Section id="difference" tone="cream" rounded={false} labelledBy="difference-title">
            <Eyebrow>{difference.label}</Eyebrow>
            <Heading id="difference-title">{difference.title}</Heading>
            <p className={styles.lead}>{difference.text}</p>
            <ul className={styles.grid}>
                {difference.items.map((item, i) => (
                    <li key={item.title} className={`${styles.card} ${styles[`c${i % 4}`]}`}>
                        <h3 className={styles.title}>{item.title}</h3>
                        <p className={styles.text}>{item.text}</p>
                    </li>
                ))}
            </ul>
        </Section>
    )
}
