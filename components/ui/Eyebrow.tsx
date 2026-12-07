import styles from "./Eyebrow.module.css"

type Tone = "terracotta" | "peach" | "yellow"

/** Small uppercase label shown above a section heading, e.g. "THE TEAM". */
export function Eyebrow({
    children,
    tone = "terracotta",
    bold = false,
}: {
    children: React.ReactNode
    tone?: Tone
    bold?: boolean
}) {
    return <p className={`${styles.eyebrow} ${styles[tone]} ${bold ? styles.bold : ""}`}>{children}</p>
}
