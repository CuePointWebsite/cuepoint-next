import styles from "./Logo.module.css"

/** The "CuePoint" wordmark: "Cue" in purple, "Point" in peach (Libre Caslon Text). */
export function Logo({ className = "" }: { className?: string }) {
    return (
        <span className={`${styles.logo} ${className}`} aria-label="CuePoint">
            <span className={styles.cue} aria-hidden="true">Cue</span>
            <span className={styles.point} aria-hidden="true">Point</span>
        </span>
    )
}
