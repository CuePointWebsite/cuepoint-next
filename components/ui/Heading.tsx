import styles from "./Heading.module.css"

/**
 * Serif section heading (Playfair Display).
 * Pass an array to force line breaks exactly like the design: ["Leadership is", "not a solo."]
 */
export function Heading({
    as: Tag = "h2",
    id,
    children,
    size = "section",
    className = "",
}: {
    as?: "h1" | "h2" | "h3"
    id?: string
    children: React.ReactNode | string[]
    size?: "hero" | "section" | "sectionTight" | "sub"
    className?: string
}) {
    const content = Array.isArray(children)
        ? children.map((line, i) => (
              <span key={i} className={styles.line}>
                  {line}
              </span>
          ))
        : children
    return (
        <Tag id={id} className={`${styles.heading} ${styles[size]} ${className}`}>
            {content}
        </Tag>
    )
}
