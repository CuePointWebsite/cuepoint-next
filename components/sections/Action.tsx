import { action } from "@/content/site"
import { ActionStage } from "@/components/decor/ActionStage"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { Section } from "@/components/ui/Section"
import { VideoCard } from "@/components/video/VideoCard"
import styles from "./Action.module.css"

export function Action() {
    return (
        <Section id="action" tone="yellow" labelledBy="action-title" className={styles.section}>
            <ActionStage />
            <div className={styles.grid}>
                <div>
                    <Eyebrow>{action.label}</Eyebrow>
                    <Heading id="action-title">{action.title}</Heading>
                </div>
                <VideoCard
                    className={styles.video}
                    src={action.video.src}
                    poster={action.video.poster}
                    title={action.video.title}
                    variant="inline"
                />
            </div>
        </Section>
    )
}
