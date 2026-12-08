import styles from "./Instruments.module.css"

/*
 * Line drawings for the band behind "Leadership is not a solo."
 * All decorative (aria-hidden by the parent), one colour, no fills.
 * Their little movements use the same 4.8 s jazz cycle as the notes.
 */

export function Drum({ className = "" }: { className?: string }) {
    return (
        <svg className={`${styles.drawing} ${className}`} viewBox="0 0 250 170" focusable="false">
            {/* bass drum */}
            <g className={styles.kick}>
                <circle className={styles.line} cx="140" cy="110" r="50" />
                <circle className={styles.line} cx="140" cy="110" r="38" />
            </g>
            {/* hi-hat: pole and two cymbals, the top one moves */}
            <path className={styles.line} d="M14 72 V164 M14 164 l-10 6 M14 164 l10 6" />
            <ellipse className={styles.line} cx="14" cy="70" rx="16" ry="3" />
            <ellipse className={`${styles.line} ${styles.hat}`} cx="14" cy="64" rx="16" ry="3" />
            {/* snare on a stand */}
            <g className={styles.snare}>
                <ellipse className={styles.line} cx="58" cy="98" rx="24" ry="6" />
                <path className={styles.line} d="M34 98 v20 q24 8 48 0 v-20" />
            </g>
            <path className={styles.line} d="M58 122 V164 M58 164 l-12 6 M58 164 l12 6" />
            {/* crash cymbal */}
            <g className={styles.crash}>
                <path className={styles.line} d="M160 62 V40" />
                <ellipse className={styles.line} cx="160" cy="37" rx="28" ry="4" />
            </g>
            {/* floor tom */}
            <ellipse className={styles.line} cx="218" cy="100" rx="22" ry="6" />
            <path className={styles.line} d="M196 100 v34 q22 8 44 0 v-34 M200 136 v30 M236 136 v30" />
        </svg>
    )
}

export function Trumpet({ className = "" }: { className?: string }) {
    return (
        <svg className={`${styles.drawing} ${className}`} viewBox="0 0 200 190" focusable="false">
            <g className={styles.trumpet}>
                {/* bell */}
                <path className={styles.line} d="M62 50 L10 26 Q0 50 10 74 L62 50" />
                {/* main tube, loop, mouthpiece */}
                <path className={styles.line} d="M62 50 H150 M150 50 H176 M176 43 v14" />
                <rect className={styles.line} x="62" y="50" width="90" height="28" rx="14" />
                {/* three valves with finger buttons */}
                {[90, 106, 122].map((x, i) => (
                    <g key={x} className={`${styles.valve} ${styles[`valve${i + 1}`]}`}>
                        <path className={styles.line} d={`M${x} 50 V38`} />
                        <circle className={styles.line} cx={x} cy="34" r="3.5" />
                    </g>
                ))}
            </g>
            {/* stand */}
            <path className={styles.line} d="M107 80 V176 M107 176 L84 188 M107 176 L130 188 M107 176 V188" />
        </svg>
    )
}

/** The gag: a small pickup with a loudspeaker on the back. Easy to remove later. */
export function EpaTruck({ className = "" }: { className?: string }) {
    return (
        <svg className={`${styles.drawing} ${className}`} viewBox="0 0 220 110" focusable="false">
            <g className={styles.truckBody}>
                {/* bed, cab, window */}
                <path className={styles.line} d="M8 80 V54 H112 V42 H142 L166 62 H206 V80 H8" />
                <path className={styles.line} d="M120 48 H141 L156 62 H120 Z" />
                {/* loudspeaker on the bed */}
                <rect className={styles.line} x="28" y="22" width="36" height="32" rx="3" />
                <circle className={styles.line} cx="46" cy="30" r="4" />
                <circle className={styles.line} cx="46" cy="43" r="7" />
                {/* headlight */}
                <circle className={styles.line} cx="203" cy="70" r="3" />
            </g>
            {/* wheels with spokes, they turn while the truck drives in */}
            {[52, 164].map((cx) => (
                <g key={cx}>
                    <circle className={styles.line} cx={cx} cy="86" r="16" />
                    <g className={styles.wheel} style={{ transformOrigin: `${cx}px 86px` }}>
                        <circle className={styles.line} cx={cx} cy="86" r="5" />
                        <path className={styles.line} d={`M${cx - 14} 86 H${cx + 14} M${cx} 72 V100`} />
                    </g>
                </g>
            ))}
        </svg>
    )
}
