"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Chewy } from "next/font/google"
import styles from "./Intro.module.css"

// A playful, rounded letter (not a script). Downloaded at build time, served from our own domain.
const playful = Chewy({ subsets: ["latin"], weight: "400", display: "swap" })

/**
 * Intro animation: a flat stage with a letter. A flower with a winking eye hops
 * on it by itself, once per beat (50 bpm). Press that letter (or tap the stage) just as
 * the flower lands: the flower turns gold, a tiny pixel explosion bursts and a
 * glockenspiel C rings. If nothing is pressed, a small copy of the letter drifts
 * upwards in a wavy line instead, silently.
 *
 * Levels: "f" first (3 hits). Only when it is solved the next letter appears:
 * "j" (2 hits, an E, a major third above the C), then "s" (2 hits, a G, a fourth
 * below the C, far left), then "l" (2 hits, a B flat, the seventh above the C,
 * far right). Each time the flower hops across to the new letter. The highest
 * level reached is remembered for this browser session (no cookies).
 *
 * When the last level is solved, the training is over: all four letters stay on
 * the stage and the pink flower carries on hopping its pattern (f three times,
 * then j, s and l twice each), now unscored. From then on every press of f, j,
 * s or l (or a tap near a letter) rings its note and lets a flower of its own
 * colour and shape rise in a wavy line and fade out, like the letters did.
 * No text on screen.
 */

// Each level has its own letter, its own spot on the stage (x in the 400-wide
// scene), the number of hits that finish it and the note that rings on a hit.
const C6 = 1046.5 // glockenspiel C
const E6 = 1318.5 // E, a major third above the C
const G5 = 784 // G, a fourth below the C
const BB6 = 1864.7 // B flat, the minor seventh above the C
const LEVELS = [
    { letter: "f", x: 200, hits: 3, freq: C6 },
    { letter: "j", x: 300, hits: 2, freq: E6 },
    { letter: "s", x: 100, hits: 2, freq: G5 },
    { letter: "l", x: 400, hits: 2, freq: BB6 },
]
const LEVEL_KEY = "cuepoint-intro-level" // highest level reached in this browser session
const FREE_KEY = "cuepoint-intro-free" // training finished in this browser session
// In free play the pink flower carries on with its pattern: f three times, then j, s and l twice each.
const FREE_PATTERN = [0, 0, 0, 1, 1, 2, 2, 3, 3]
const BLOOM_MS = 1900 // how long a risen flower stays in the DOM (animation is 1800 ms)

const SHIFT = -50 // centres the four letters (x 100 to 400, middle 250) in the 400-wide scene
const LAND_MS = 648 // landing inside a 900 ms hop, 72 % (keep in step with Intro.module.css)
const BPM = 50 // one hop per beat
const PERIOD_MS = 60000 / BPM // 1200 ms, always the same
const HIT_WINDOW_MS = 140 // how far from the landing a keypress still counts

// A tiny pixel explosion: fixed, pseudo-random squares flying outwards.
const PIXEL_COLOURS = ["#ffd966", "#ffe9a8", "#fff4cf", "#f5c242"]
const PIXELS = Array.from({ length: 16 }, (_, i) => {
    const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
    const r2 = Math.abs(Math.sin(i * 78.233 + 1.7) * 24634.6345) % 1
    const angle = (i / 16) * Math.PI * 2 + r1 * 0.6
    const radius = 46 + r2 * 34
    return {
        dx: Math.round(Math.cos(angle) * radius),
        dy: Math.round(Math.sin(angle) * radius + 8), // a little pull downwards
        size: [2, 3, 4][i % 3],
        colour: PIXEL_COLOURS[i % PIXEL_COLOURS.length],
    }
})

// One flower for each letter, in its own colour and shape (the hero flower is the pink peony).
const BLOOMS = [
    { petals: 5, rx: 14, ry: 19, outer: "#fbf7f2", inner: "#eadfd6", centre: "#e8c26a" }, // f: white blossom
    { petals: 8, rx: 15, ry: 21, outer: "#f5d36a", inner: "#e8aa3c", centre: "#d98a2b" }, // j: yellow rose
    { petals: 6, rx: 15, ry: 22, outer: "#26346e", inner: "#141b47", centre: "#8a6aa6" }, // s: navy anemone
    { petals: 5, rx: 20, ry: 24, outer: "#f08078", inner: "#e0605c", centre: "#f2c14e" }, // l: coral poppy
]

function Bloom({ level }: { level: number }) {
    const k = BLOOMS[level]
    const step = 360 / k.petals
    return (
        <g>
            {Array.from({ length: k.petals }, (_, i) => (
                <ellipse key={`o${i}`} cx={0} cy={-k.ry * 0.62} rx={k.rx} ry={k.ry} fill={k.outer} transform={`rotate(${i * step})`} />
            ))}
            {Array.from({ length: k.petals }, (_, i) => (
                <ellipse key={`i${i}`} cx={0} cy={-k.ry * 0.4} rx={k.rx * 0.6} ry={k.ry * 0.6} fill={k.inner} transform={`rotate(${i * step + step / 2})`} />
            ))}
            <circle r={k.rx * 0.36} fill={k.centre} />
        </g>
    )
}

const PETALS = 9
const EYE = "#3b2431"

function Flower({ gold = false }: { gold?: boolean }) {
    const step = 360 / PETALS
    return (
        <g>
            {Array.from({ length: PETALS }, (_, i) => (
                <ellipse key={`o${i}`} cx={0} cy={-15} rx={17} ry={24} fill={gold ? "#ffd24a" : "#f4b6b0"} transform={`rotate(${i * step})`} />
            ))}
            {Array.from({ length: PETALS }, (_, i) => (
                <ellipse key={`i${i}`} cx={0} cy={-10} rx={10} ry={14} fill={gold ? "#f2a900" : "#ee8f8c"} transform={`rotate(${i * step + step / 2})`} />
            ))}
            {/* a face: one open eye, one that winks, a small smile */}
            <ellipse cx={-6} cy={-4} rx={2.4} ry={3.2} fill={EYE} />
            <g transform="translate(6 -4)">
                <ellipse className={styles.wink} rx={2.4} ry={3.2} fill={EYE} />
            </g>
            <path d="M-5 5 Q0 9.5 5 5" stroke={EYE} strokeWidth={1.7} strokeLinecap="round" fill="none" />
        </g>
    )
}

type Travel = { from: number; to: number }
type Drift = { key: number; x: number; letter: string }
type Risen = { id: number; level: number }

export function Intro() {
    const [run, setRun] = useState(0) // changes with every hop, restarts the CSS animation
    const [active, setActive] = useState(0) // level that must be played now
    const [pos, setPos] = useState(0) // level whose letter the flower stands on
    const [travel, setTravel] = useState<Travel | null>(null) // set for the hop that carries the flower to a new letter
    const [hit, setHit] = useState(0) // counts correct presses, restarts the pixel explosion
    const [burstX, setBurstX] = useState(200) // where the last explosion happened
    const [goldRun, setGoldRun] = useState(0) // hop that was answered correctly: its flower turns gold
    const [free, setFree] = useState(false) // training finished: free play
    const [risen, setRisen] = useState<Risen[]>([]) // flowers on their way up
    const [drift, setDrift] = useState<Drift | null>(null) // the letter that drifts up after a missed landing

    const audio = useRef<AudioContext | null>(null)
    const landAt = useRef(0) // time of the current landing (performance.now)
    const runNow = useRef(0) // number of the current hop
    const scored = useRef(true) // true once this landing has been answered, or before the first hop
    const highestRef = useRef(0) // highest level reached (remembered for the session)
    const activeRef = useRef(0)
    const posRef = useRef(0)
    const hitsRef = useRef(0) // hits in the active level
    const freeRef = useRef(false)
    const bloomId = useRef(0)
    const svgRef = useRef<SVGSVGElement>(null)
    const expected = useRef("") // letter that counts for the current hop

    const chime = useCallback((freq: number) => {
        try {
            const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
            audio.current = audio.current ?? new Ctx()
            const ctx = audio.current
            if (ctx.state === "suspended") ctx.resume()
            const now = ctx.currentTime
            // Glockenspiel note. A struck metal bar: a bright fundamental plus
            // short, inharmonic overtones.
            ;[
                { ratio: 1, level: 0.28, decay: 1.6 },
                { ratio: 2.76, level: 0.09, decay: 0.55 },
                { ratio: 5.4, level: 0.035, decay: 0.2 },
            ].forEach(({ ratio, level, decay }) => {
                const osc = ctx.createOscillator()
                const gain = ctx.createGain()
                osc.type = "sine"
                osc.frequency.value = freq * ratio
                gain.gain.setValueAtTime(0.0001, now)
                gain.gain.exponentialRampToValueAtTime(level, now + 0.004)
                gain.gain.exponentialRampToValueAtTime(0.0001, now + decay)
                osc.connect(gain).connect(ctx.destination)
                osc.start(now)
                osc.stop(now + decay + 0.05)
            })
        } catch {
            // No audio: the gold flower and the pixels still show a hit.
        }
    }, [])

    // Pick up the level reached earlier in this browser session.
    useEffect(() => {
        try {
            // Open /intro/?reset to start from the beginning again.
            if (new URLSearchParams(window.location.search).has("reset")) {
                sessionStorage.removeItem(LEVEL_KEY)
                sessionStorage.removeItem(FREE_KEY)
                return
            }
            if (sessionStorage.getItem(FREE_KEY)) {
                const last = LEVELS.length - 1
                freeRef.current = true
                activeRef.current = last
                posRef.current = last
                setFree(true)
                setActive(last)
                setPos(last)
                return
            }
            const saved = Number(sessionStorage.getItem(LEVEL_KEY))
            if (Number.isInteger(saved) && saved > 0 && saved < LEVELS.length) {
                highestRef.current = saved
                activeRef.current = saved
                posRef.current = saved
                setActive(saved)
                setPos(saved)
            }
        } catch {}
    }, [])

    // The flower hops by itself, every PERIOD_MS. Shortly after each landing, if
    // nobody pressed, a small copy of the letter drifts up.
    useEffect(() => {
        let start = 0
        let interval = 0
        let missTimer = 0
        let patternIdx = 0
        const hop = () => {
            const free = freeRef.current
            const target = free ? FREE_PATTERN[patternIdx++ % FREE_PATTERN.length] : activeRef.current
            const from = posRef.current
            expected.current = free ? "" : LEVELS[target].letter
            landAt.current = performance.now() + LAND_MS
            scored.current = free // in free play nothing is scored, no letter drifts up
            runNow.current += 1
            // A new level: this hop carries the flower across to the new letter.
            setTravel(from !== target ? { from: LEVELS[from].x - 200, to: LEVELS[target].x - 200 } : null)
            posRef.current = target
            setPos(target)
            setRun(runNow.current)
            if (free) return
            missTimer = window.setTimeout(() => {
                if (scored.current) return
                scored.current = true
                setDrift({ key: runNow.current, x: LEVELS[target].x, letter: LEVELS[target].letter })
            }, LAND_MS + HIT_WINDOW_MS)
        }
        start = window.setTimeout(() => {
            hop()
            interval = window.setInterval(hop, PERIOD_MS)
        }, 600)
        return () => {
            window.clearTimeout(start)
            window.clearInterval(interval)
            window.clearTimeout(missTimer)
        }
    }, [])

    const press = useCallback(() => {
        if (scored.current) return
        if (Math.abs(performance.now() - landAt.current) > HIT_WINDOW_MS) return
        scored.current = true
        setHit((n) => n + 1)
        setBurstX(LEVELS[posRef.current].x)
        setGoldRun(runNow.current)
        chime(LEVELS[posRef.current].freq) // sound only for a correct press
        // Enough hits: on to the next letter; after the last one the training is over.
        // The highest level reached is never taken back.
        hitsRef.current += 1
        if (hitsRef.current >= LEVELS[activeRef.current].hits) {
            hitsRef.current = 0
            const next = activeRef.current + 1
            if (next >= LEVELS.length) {
                // The last level is solved: the training is over, free play begins.
                freeRef.current = true
                setFree(true)
                try {
                    sessionStorage.setItem(FREE_KEY, "1")
                } catch {}
                return
            }
            activeRef.current = next
            setActive(next)
            if (next > highestRef.current) {
                highestRef.current = next
                try {
                    sessionStorage.setItem(LEVEL_KEY, String(next))
                } catch {}
            }
        }
    }, [chime])

    // Free play: a note and a flower of its own colour and shape rising from the letter.
    const play = useCallback(
        (level: number) => {
            chime(LEVELS[level].freq)
            const id = (bloomId.current += 1)
            setRisen((list) => [...list, { id, level }])
            window.setTimeout(() => setRisen((list) => list.filter((r) => r.id !== id)), BLOOM_MS)
        },
        [chime],
    )

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
            const key = e.key.toLowerCase()
            if (freeRef.current) {
                const level = LEVELS.findIndex((l) => l.letter === key)
                if (level >= 0) play(level)
            } else if (key === expected.current) press()
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [press, play])

    // Start over: forget the level, clear the stage and begin with "f" again.
    const reset = () => {
        try {
            sessionStorage.removeItem(LEVEL_KEY)
            sessionStorage.removeItem(FREE_KEY)
        } catch {}
        freeRef.current = false
        activeRef.current = 0
        posRef.current = 0
        highestRef.current = 0
        hitsRef.current = 0
        scored.current = true // nothing to answer until the next hop
        expected.current = ""
        setFree(false)
        setActive(0)
        setPos(0)
        setTravel(null)
        setHit(0)
        setGoldRun(0)
        setDrift(null)
        setRisen([])
    }

    // Tapping the stage: in free play it plays the letter nearest to the tap.
    const onTap = (e: React.MouseEvent) => {
        if (!freeRef.current) return press()
        const svg = svgRef.current
        const ctm = svg?.getScreenCTM()
        if (!svg || !ctm) return
        const pt = svg.createSVGPoint()
        pt.x = e.clientX
        pt.y = e.clientY
        const x = pt.matrixTransform(ctm.inverse()).x - SHIFT
        let nearest = 0
        LEVELS.forEach((l, i) => {
            if (Math.abs(l.x - x) < Math.abs(LEVELS[nearest].x - x)) nearest = i
        })
        play(nearest)
    }

    const flowerX = LEVELS[pos].x - 200

    return (
        <div className={styles.overlay}>
            <button
                type="button"
                className={styles.scene}
                onClick={onTap}
                aria-label={free ? "Press F, J, S or L to play a note" : `Press ${LEVELS[active].letter.toUpperCase()} just as the flower lands`}
            >
                <svg ref={svgRef} viewBox="0 50 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    {/* flat stage */}
                    <rect x="-3000" y="226" width="6400" height="3000" fill="#6b5ca1" />
                    <rect x="-3000" y="226" width="6400" height="6" fill="#8f82c0" />

                    <g transform={`translate(${SHIFT} 0)`}>
                        {/* the letters of this round; the inactive ones fade back, a new one pops in. A later letter is only here once the task before it is solved. */}
                        {LEVELS.slice(0, free ? LEVELS.length : Math.max(active, pos) + 1).map((l, i) => (
                            <text
                                key={l.letter}
                                className={`${styles.mark} ${styles.appear} ${!free && i !== active ? styles.past : ""}`}
                                style={{ fontFamily: playful.style.fontFamily }}
                                x={l.x}
                                y="296"
                                fill="#fbf7f1"
                            >
                                {l.letter}
                            </text>
                        ))}

                        {/* no press at the landing: a small copy of the letter drifts up in a wavy line */}
                        {drift && (
                            <g key={`drift${drift.key}`} transform={`translate(${drift.x} 262)`}>
                                <g className={styles.rise}>
                                    <g className={styles.wave}>
                                        <text
                                            className={styles.mark}
                                            style={{ fontFamily: playful.style.fontFamily }}
                                            x="0"
                                            y="20"
                                            fill="#fbf7f1"
                                            fontSize="34"
                                        >
                                            {drift.letter}
                                        </text>
                                    </g>
                                </g>
                            </g>
                        )}

                        {/* free play: flowers rising from their letters, like the letters did */}
                        {risen.map((r) => (
                            <g key={r.id} transform={`translate(${LEVELS[r.level].x} 252)`}>
                                <g className={styles.rise}>
                                    <g className={styles.wave}>
                                        <g transform="scale(0.7)">
                                            <Bloom level={r.level} />
                                        </g>
                                    </g>
                                </g>
                            </g>
                        ))}

                        {/* the flower: on its letter, or carried across to the new one */}
                        <g
                            key={`run${run}`}
                            className={travel ? styles.travel : undefined}
                            style={travel ? ({ "--from": `${travel.from}px`, "--to": `${travel.to}px` } as React.CSSProperties) : undefined}
                            transform={travel ? undefined : `translate(${flowerX} 0)`}
                        >
                            <g className={styles.hop}>
                                <g className={styles.squash}>
                                    <path d="M200 262 C198 246 202 234 200 220" stroke="#5f8a58" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                                    <ellipse cx="193" cy="244" rx="4" ry="9" fill="#7aa56f" transform="rotate(-35 193 244)" />
                                    <g transform="translate(200 206) scale(0.95)">
                                        <Flower />
                                        {goldRun === run && (
                                            <g className={styles.goldFlower}>
                                                <Flower gold />
                                            </g>
                                        )}
                                    </g>
                                </g>
                            </g>
                        </g>

                        {/* the pixel explosion after a correct press, bursting from the flower */}
                        {hit > 0 && (
                            <g key={`hit${hit}`} transform={`translate(${burstX} 206)`}>
                                {PIXELS.map((p, i) => (
                                    <rect
                                        key={i}
                                        className={styles.pixel}
                                        x={-p.size / 2}
                                        y={-p.size / 2}
                                        width={p.size}
                                        height={p.size}
                                        fill={p.colour}
                                        style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px` } as React.CSSProperties}
                                    />
                                ))}
                            </g>
                        )}
                    </g>
                </svg>
            </button>
            <button
                type="button"
                className={styles.reset}
                onClick={(e) => {
                    reset()
                    e.currentTarget.blur()
                }}
                aria-label="Start over"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 5a7 7 0 1 1-6.7 9h2.1A5 5 0 1 0 12 7v3L7 6l5-4z" />
                </svg>
            </button>
        </div>
    )
}
