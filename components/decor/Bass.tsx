import type { CSSProperties } from "react"
import styles from "./Bass.module.css"

/**
 * Notes leave the belly of the bass in a swinging jazz pattern, in this order:
 * "long-short, long-short, rest, long-short" over one cycle of 4.8 s (4 beats of 1.2 s).
 * `delay` = when the note starts (it matches the string pluck in Bass.module.css),
 * `amp` = how far it swings up and down, `glyph` = the note shape.
 */
const notes = [
    { delay: 0, amp: 16, glyph: "eighth" },
    { delay: 0.8, amp: 12, glyph: "quarter" },
    { delay: 1.2, amp: 18, glyph: "eighth" },
    { delay: 2.4, amp: 14, glyph: "quarter" },
    { delay: 3.2, amp: 17, glyph: "eighth" },
    { delay: 3.6, amp: 11, glyph: "quarter" },
] as const

/**
 * A double bass that sways gently while its notes drift to the right.
 * Pure CSS, decorative only. Size comes from the place where it is used,
 * and `--travel` (set there) says how far the notes fly.
 */
export function Bass({ className = "", withNotes = true }: { className?: string; withNotes?: boolean }) {
    return (
        <div className={`${styles.wrap} ${className}`} aria-hidden="true">
            <svg className={styles.bass} viewBox="0 0 120 300" focusable="false">
                <g className={styles.sway}>
                    {/* body */}
                    <path
                        className={styles.body}
                        d="M52 118 C44 120 36 128 34 140 C33 152 42 158 44 170 C45 178 22 190 22 226 C22 264 40 288 60 288 C80 288 98 264 98 226 C98 190 75 178 76 170 C78 158 87 152 86 140 C84 128 76 120 68 118 Z"
                    />
                    {/* neck, scroll and pegs */}
                    <rect className={styles.solid} x="56" y="26" width="8" height="96" rx="2" />
                    <circle className={styles.line} cx="60" cy="17" r="8" />
                    <path className={styles.line} d="M52 14 h-7 M52 21 h-7 M68 14 h7 M68 21 h7" />
                    {/* f-holes */}
                    <path className={styles.line} d="M47 152 c-3 4 -3 8 0 12 c3 4 3 8 0 12" />
                    <path className={styles.line} d="M73 152 c3 4 3 8 0 12 c-3 4 -3 8 0 12" />
                    {/* bridge, tailpiece and endpin */}
                    <path className={styles.line} d="M48 222 h24" />
                    <path className={styles.solid} d="M54 268 L66 268 L63 240 L57 240 Z" />
                    <path className={styles.line} d="M60 288 V298" />
                    {/* strings */}
                    <g className={styles.strings}>
                        <path d="M57 28 L56 266" />
                        <path d="M59 28 L58.5 266" />
                        <path d="M61 28 L61.5 266" />
                        <path d="M63 28 L64 266" />
                    </g>
                    {/* the plucked string trembles, in the same rhythm as the notes */}
                    <ellipse className={styles.tremble} cx="60" cy="147" rx="3.4" ry="119" />
                </g>
            </svg>

            {/* in the band the notes are drawn by NoteStream instead */}
            {withNotes && notes.map((n) => (
                <span
                    key={n.delay}
                    className={styles.track}
                    style={{ "--delay": `${n.delay}s`, "--amp": `${n.amp}px` } as CSSProperties}
                >
                    <svg className={styles.note} viewBox="0 0 16 22" focusable="false">
                        <path d="M10 2 V17" />
                        <ellipse cx="6.5" cy="17.5" rx="4" ry="3" />
                        {n.glyph === "eighth" && <path d="M10 2 C11 7 16 8 15 13" />}
                    </svg>
                </span>
            ))}
        </div>
    )
}
