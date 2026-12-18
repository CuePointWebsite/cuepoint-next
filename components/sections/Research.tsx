import { research as r } from "@/content/site"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import styles from "./Research.module.css"

function ExternalLink({ href, label, context }: { href: string; label: string; context: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            {label}
            {" "}
            <span className={styles.arrow} aria-hidden="true">
                ↗
            </span>
            <span className="visually-hidden"> ({context}, opens in a new tab)</span>
        </a>
    )
}

/** "The science behind the practice": precedents at business schools + selected research. */
export function Research({ first = false }: { first?: boolean }) {
    return (
        <Section id="research" tone="lavender" spacing="large" labelledBy="research-title" className={`${styles.section} ${first ? styles.first : ""}`}>
            <div className={styles.top}>
                <div>
                    <Eyebrow>{r.label}</Eyebrow>
                    <Heading id="research-title" as={first ? "h1" : "h2"}>{r.title}</Heading>
                </div>
                <div className={styles.topText}>
                    {r.text.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </div>

            {/* Independent examples at other schools – not partners, not evidence */}
            <div className={styles.block}>
                <div className={styles.blockHead}>
                    <Eyebrow>{r.schools.label}</Eyebrow>
                    <Heading as="h3" size="sub">
                        {r.schools.title}
                    </Heading>
                    <p className={styles.blockIntro}>{r.schools.intro}</p>
                </div>
                <ol className={styles.schools}>
                    {r.schools.items.map((s, i) => (
                        <li key={s.school} className={styles.school}>
                            <span className={styles.schoolNo} aria-hidden="true">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className={styles.schoolName}>{s.school}</p>
                            <div className={styles.schoolBody}>
                                <p className={styles.schoolTitle}>
                                    {s.url ? <ExternalLink href={s.url} label={s.title} context={s.school} /> : s.title}
                                </p>
                                <p className={styles.schoolText}>{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <p className={styles.note}>{r.schools.note}</p>
            </div>

            <div className={styles.block}>
                <Eyebrow>{r.studies.label}</Eyebrow>
                <ul className={styles.research}>
                    {r.studies.items.map((st) => (
                        <li key={st.title} className={styles.study}>
                            <p className={styles.studyTitle}>
                                {st.url ? <ExternalLink href={st.url} label={st.title} context={st.authors} /> : st.title}
                            </p>
                            <p className={styles.studyText}>
                                {st.authors}
                                {st.year && ` (${st.year})`}. {st.text}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}
