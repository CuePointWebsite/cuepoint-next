import styles from "./Section.module.css"

export type SectionTone =
    | "cream"
    | "cream2"
    | "yellow"
    | "yellowSoft"
    | "salmon"
    | "purpleSoft"
    | "peach"
    | "purple"
    | "lavender"

/**
 * A full-width page section with rounded corners.
 * `id` is the anchor the navigation scrolls to (e.g. "team" for "#team").
 */
export function Section({
    id,
    tone = "cream",
    rounded = true,
    spacing = "regular",
    className = "",
    labelledBy,
    children,
}: {
    id?: string
    tone?: SectionTone
    rounded?: boolean | "bottom"
    spacing?: "regular" | "large" | "none"
    className?: string
    labelledBy?: string
    children: React.ReactNode
}) {
    const radius = rounded === "bottom" ? styles.roundedBottom : rounded ? styles.rounded : ""
    return (
        <section
            id={id}
            aria-labelledby={labelledBy}
            className={`${styles.section} ${styles[tone]} ${radius} ${styles[spacing]} ${className}`}
        >
            <div className="container">{children}</div>
        </section>
    )
}
