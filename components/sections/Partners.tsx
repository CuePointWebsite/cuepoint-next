import { partners } from "@/content/site"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import styles from "./Partners.module.css"

export function Partners() {
    return (
        <Section id="partners" tone="cream2" rounded={false} labelledBy="partners-title">
            <div className={styles.row}>
                <div className={styles.text}>
                    <Heading id="partners-title" size="sectionTight">
                        {partners.title}
                    </Heading>
                    <p className={styles.lead}>{partners.text}</p>
                </div>
                <ul className={styles.logos}>
                    {partners.logos.map((l) => (
                        <li key={l.name}>
                            <a href={l.url} target="_blank" rel="noopener noreferrer" className={styles.logo}>
                                <img
                                    src={l.src}
                                    alt={`${l.name} (opens in a new tab)`}
                                    width={l.width}
                                    height={l.height}
                                    style={{ width: l.width, height: l.height }}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}
