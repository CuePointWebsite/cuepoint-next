import { whyItWorks as w } from "@/content/site"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import { VideoCard } from "@/components/video/VideoCard"
import styles from "./WhyItWorks.module.css"

export function WhyItWorks() {
    return (
        <Section id="why-it-works" tone="purpleSoft" spacing="large" labelledBy="why-title" className={styles.section}>
            <Eyebrow tone="peach">{w.label}</Eyebrow>
            <Heading id="why-title">{w.title}</Heading>

            <div className={styles.grid}>
                <div className={styles.intro}>
                    <p className={styles.introTitle}>
                        {w.intro.title.map((line) => (
                            <span key={line}>{line}</span>
                        ))}
                    </p>
                    <p className={styles.introText}>{w.intro.text}</p>
                </div>
                {w.videos.map((v) => (
                    <VideoCard
                        key={v.src}
                        variant="framed"
                        src={v.src}
                        poster={`${v.poster}-1448.webp`}
                        posterSrcSet={`${v.poster}-700.webp 700w, ${v.poster}-1448.webp 1448w`}
                        title={v.title}
                    />
                ))}
            </div>

            {/* New: the science behind the practice */}
            <div className={styles.science}>
                <div>
                    <Eyebrow tone="yellow">{w.science.label}</Eyebrow>
                    <Heading as="h3" size="sub">
                        {w.science.title}
                    </Heading>
                </div>
                <div className={styles.scienceText}>
                    {w.science.text.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </div>

            {/* Precedents at other business schools – independent examples, not partners */}
            <div className={styles.block}>
                <div className={styles.schoolsHead}>
                    <Eyebrow tone="yellow">{w.schools.label}</Eyebrow>
                    <Heading as="h3" size="sub">
                        {w.schools.title}
                    </Heading>
                    <p className={styles.schoolsIntro}>{w.schools.intro}</p>
                </div>
                <ol className={styles.schools}>
                    {w.schools.items.map((s, i) => (
                        <li key={s.school} className={styles.school}>
                            <span className={styles.schoolNo} aria-hidden="true">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className={styles.schoolName}>{s.school}</p>
                            <div className={styles.schoolBody}>
                                <p className={styles.schoolTitle}>
                                    {s.url ? (
                                        <a href={s.url} target="_blank" rel="noopener noreferrer">
                                            {s.title}
                                            {"\u00a0"}
                                            <span className={styles.arrow} aria-hidden="true">
                                                ↗
                                            </span>
                                            <span className="visually-hidden"> ({s.school}, opens in a new tab)</span>
                                        </a>
                                    ) : (
                                        s.title
                                    )}
                                </p>
                                <p className={styles.schoolText}>{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <p className={styles.note}>{w.schools.note}</p>
            </div>

            {/* New: selected research */}
            <div className={styles.block}>
                <Eyebrow tone="yellow">{w.research.label}</Eyebrow>
                <ul className={styles.research}>
                    {w.research.items.map((r) => (
                        <li key={r.title} className={styles.study}>
                            <p className={styles.studyTitle}>
                                {r.url ? (
                                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                                        {r.title}
                                    </a>
                                ) : (
                                    r.title
                                )}
                                {r.year && <span className={styles.year}> ({r.year})</span>}
                            </p>
                            <p className={styles.studyText}>{r.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}
