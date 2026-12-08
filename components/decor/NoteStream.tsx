import type { CSSProperties } from "react"
import styles from "./NoteStream.module.css"

/** Heights of the up-and-down swing (px), used in turn so the notes do not move all alike. */
const AMPS = [16, 12, 18, 14, 17, 11]

/**
 * Swinging notes that fly from one place to another (all numbers are percent of the band lane).
 * `from` / `to` = x position, `y0` / `y1` = height above the floor.
 * `delays` = when each note leaves, in seconds inside one phrase (a swung jazz pattern, not a steady beat).
 * The phrase is played once, when `on` becomes true.
 */
export function NoteStream({
    from,
    to,
    y0,
    y1,
    delays,
    on,
}: {
    from: number
    to: number
    y0: number
    y1: number
    delays: readonly number[]
    on: boolean
}) {
    const streamStyle = { "--from": from, "--y0": y0 } as CSSProperties
    return (
        <div className={styles.stream} data-on={on} style={streamStyle}>
            {delays.map((delay, i) => {
                const trackStyle = {
                    "--delay": `${delay}s`,
                    "--amp": `${AMPS[i % AMPS.length]}px`,
                    "--dx": to - from,
                    "--dy": -(y1 - y0), // up on the screen = a smaller number
                } as CSSProperties
                return (
                    <span key={delay} className={styles.track} style={trackStyle}>
                        <span className={styles.pos}>
                            <svg className={styles.note} viewBox="0 0 16 22" focusable="false">
                                <path d="M10 2 V17" />
                                <ellipse cx="6.5" cy="17.5" rx="4" ry="3" />
                                {i % 2 === 0 && <path d="M10 2 C11 7 16 8 15 13" />}
                            </svg>
                        </span>
                    </span>
                )
            })}
        </div>
    )
}
