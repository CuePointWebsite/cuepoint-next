import { whyItWorks as w } from "@/content/site"
import { Button } from "@/components/ui/Button"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import { VideoCard } from "@/components/video/VideoCard"
import styles from "./WhyItWorks.module.css"

export function WhyItWorks() {
    return (
        <Section id="why-it-works" tone="purpleSoft" spacing="large" labelledBy="why-title" className={styles.section}>
            <Eyebrow>{w.label}</Eyebrow>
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

            <p className={styles.more}>
                <Button href={w.more.href} variant="peach">
                    {w.more.label} <span aria-hidden="true">→</span>
                </Button>
            </p>
        </Section>
    )
}
