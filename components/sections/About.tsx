import { about } from "@/content/site"
import { Band } from "@/components/decor/Band"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import styles from "./TwoColumn.module.css"

export function About() {
    return (
        <Section id="about" tone="cream2" rounded={false} labelledBy="about-title" className={styles.about}>
            <Band />
            <div className={styles.grid}>
                <div>
                    <Eyebrow>{about.label}</Eyebrow>
                    <Heading id="about-title">{about.title}</Heading>
                </div>
                <div className={styles.body}>
                    {about.text.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </div>
        </Section>
    )
}
