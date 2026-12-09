"use client"

import { useEffect, useRef, useState } from "react"
import { Bass } from "./Bass"
import { Drum, EpaTruck, Trumpet } from "./Instruments"
import { NoteStream } from "./NoteStream"
import styles from "./Band.module.css"

/*
 * The notes are passed on like a relay. One phrase = the notes leave one after another
 * (within PHRASE_MS), each flies FLIGHT_MS (see NoteStream.module.css). When the last note
 * has landed there is a short pause, then the player who was just reached sends the next phrase.
 */
const FLIGHT_MS = 3600
const PHRASE_MS = 2400
const PAUSE_MS = 1200
const STEP_MS = PHRASE_MS + FLIGHT_MS + PAUSE_MS
/** A player fades in just before the first note lands. */
const ARRIVE_MS = FLIGHT_MS - 300

/**
 * The band, left to right. x = centre (% of the lane), h = height (% of the lane).
 * `delays` = when the notes of this player leave, in seconds, as a swung jazz pattern
 * (all inside PHRASE_MS). `y` = height of the notes above the floor (% of the lane).
 */
const players = [
    { id: "bass", x: 7, h: 100, y: 33, delays: [0, 0.8, 1.2, 2.0, 2.4] },
    { id: "drum", x: 33, h: 42, y: 22, delays: [0, 0.4, 1.2, 1.6, 2.4] },
    { id: "trumpet", x: 59, h: 56, y: 44, delays: [0, 0.8, 1.2, 2.0] },
    { id: "truck", x: 85, h: 30, y: 14, delays: [0.4, 1.2, 2.0] },
] as const

/** Where the notes of the very last player (the truck) go: out to the right. */
const OUT_X = 108

/**
 * Background of "Leadership is not a solo.": a jazz band that trickles in, one by one.
 * When the section reaches the middle of the screen, the bass of the section above fades
 * out (data-band on <html>) and the bass of the band is already there. Its notes fly to the empty
 * place of the drums, and when they land the drums fade in. Their notes catch the trumpet,
 * and the trumpet's notes catch the truck (a gag, easy to remove later).
 * When the section leaves the screen, everybody leaves and it starts again next time.
 */
export function Band() {
    const ref = useRef<HTMLDivElement>(null)
    const [count, setCount] = useState(0) // how many players are in
    const [link, setLink] = useState(0) // how many players have sent their notes (so far)
    const [run, setRun] = useState(0) // changes on every new start, so all movements start together

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const root = document.documentElement
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let timers: number[] = []
        const clear = () => {
            timers.forEach((t) => window.clearTimeout(t))
            timers = []
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                clear()
                // "in view" = the section has reached the upper 45 % of the screen (as for the bass above)
                if (!entry.isIntersecting) {
                    delete root.dataset.band
                    setCount(0)
                    setLink(0)
                    return
                }
                // tells the bass of the section above to fade out
                root.dataset.band = "on"
                if (reduced) {
                    setCount(players.length) // no motion: everyone is just there
                    return
                }
                setRun((r) => r + 1)
                // the bass is there and sends the first phrase
                timers.push(
                    window.setTimeout(() => {
                        setCount(1)
                        setLink(1)
                    }, 60),
                )
                for (let k = 1; k < players.length; k++) {
                    // player k fades in when the first note of the phrase before lands ...
                    timers.push(window.setTimeout(() => setCount(k + 1), 60 + (k - 1) * STEP_MS + ARRIVE_MS))
                    // ... and sends its own phrase after the last note has landed and a short pause
                    timers.push(window.setTimeout(() => setLink(k + 1), 60 + k * STEP_MS))
                }
            },
            { rootMargin: "0px 0px -55% 0px", threshold: 0 },
        )
        observer.observe(el)

        return () => {
            clear()
            delete root.dataset.band
            observer.disconnect()
        }
    }, [])

    return (
        <div ref={ref} className={styles.band} aria-hidden="true">
            <div className={styles.lane} key={run}>
                {players.map((p, i) => (
                    <div
                        key={p.id}
                        className={`${styles.slot} ${styles[p.id]}`}
                        data-on={count > i}
                        style={{ "--x": p.x, "--h": `${p.h}%` } as React.CSSProperties}
                    >
                        <div className={styles.figure}>
                            {p.id === "bass" && <Bass className={styles.bassDrawing} withNotes={false} />}
                            {p.id === "drum" && <Drum />}
                            {p.id === "trumpet" && <Trumpet />}
                            {p.id === "truck" && <EpaTruck />}
                        </div>
                    </div>
                ))}
                {players.map((p, i) => {
                    const next = players[i + 1]
                    return (
                        <NoteStream
                            key={p.id}
                            from={p.x}
                            to={next ? next.x : OUT_X}
                            y0={p.y}
                            y1={next ? next.y : p.y + 8}
                            delays={p.delays}
                            on={link > i}
                        />
                    )
                })}
            </div>
        </div>
    )
}
