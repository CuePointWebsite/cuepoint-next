import styles from "./Button.module.css"

type Variant = "purple" | "peach"

/**
 * Pill-shaped link button. Grows 10% on hover, like on the Framer site.
 * mailto: links open the visitor's email program.
 */
export function Button({
    href,
    children,
    variant = "purple",
    size = "regular",
    className = "",
}: {
    href: string
    children: React.ReactNode
    variant?: Variant
    size?: "regular" | "header"
    className?: string
}) {
    return (
        <a href={href} className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}>
            {children}
        </a>
    )
}
