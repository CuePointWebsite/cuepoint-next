import styles from "./Metronome.module.css"

/**
 * A quiet metronome. Pure CSS, no JavaScript. One swing = one second (60 bpm).
 * Decorative only, so it is hidden from screen readers.
 */
export function Metronome({ className = "" }: { className?: string }) {
    return (
        <svg
            className={`${styles.metronome} ${className}`}
            viewBox="0 0 80 120"
            aria-hidden="true"
            focusable="false"
        >
            <path className={styles.body} d="M20 112 L31 10 Q40 4 49 10 L60 112 Z" />
            <rect className={styles.base} x="14" y="108" width="52" height="6" rx="3" />
            <g className={styles.arm}>
                <rect className={styles.rod} x="39" y="16" width="2" height="90" rx="1" />
                <rect className={styles.weight} x="35" y="30" width="10" height="9" rx="2" />
            </g>
            <circle className={styles.pivot} cx="40" cy="106" r="3" />
        </svg>
    )
}
