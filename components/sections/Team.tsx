import { team } from "@/content/site"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import styles from "./Team.module.css"

export function Team() {
    return (
        <Section id="team" tone="salmon" labelledBy="team-title">
            <Eyebrow tone="yellow">{team.label}</Eyebrow>
            <Heading id="team-title">{team.title}</Heading>
            <ul className={styles.grid}>
                {team.members.map((m) => {
                    const photo = (
                        <img
                            src={m.image.src}
                            alt={m.image.alt}
                            width={233}
                            height={233}
                            loading="lazy"
                            decoding="async"
                        />
                    )
                    return (
                        <li key={m.name} className={styles.member}>
                            {m.url ? (
                                <a
                                    href={m.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.photo} ${styles.link}`}
                                    aria-label={`${m.name} (opens in a new tab)`}
                                >
                                    {photo}
                                </a>
                            ) : (
                                <span className={styles.photo}>{photo}</span>
                            )}
                            <h3 className={styles.name}>{m.name}</h3>
                            <p className={`${styles.lines} ${"boldFirstLine" in m && m.boldFirstLine ? styles.small : ""}`}>
                                {m.lines.map((line, i) => (
                                    <span key={line} className={"boldFirstLine" in m && m.boldFirstLine && i === 0 ? styles.bold : undefined}>
                                        {line}
                                    </span>
                                ))}
                            </p>
                        </li>
                    )
                })}
            </ul>
        </Section>
    )
}
