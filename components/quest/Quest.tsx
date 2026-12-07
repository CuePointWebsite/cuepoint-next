"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { quest } from "@/content/site"
import styles from "./Quest.module.css"

/**
 * Entry screen (ADR-0012). The visitor chooses "Access" (site opens at once) or
 * "Experience" (short call-and-response game on a four-spot stage).
 * Always skippable. Remembers the choice for this browser session only
 * (sessionStorage, no cookies). Without JavaScript the site is simply open.
 */

type Step = "wait" | "choice" | "quest" | "closed"
const KEY = "cuepoint-entry"
// Four spots, left to right. Frequencies in Hz (D, F, G, A).
const TONES = [293.66, 349.23, 392.0, 440.0]
const PHRASE_LENGTH = 3
const MAX_MISSES = 2

function makePhrase() {
    const phrase: number[] = []
    while (phrase.length < PHRASE_LENGTH) {
        const next = Math.floor(Math.random() * TONES.length)
        if (next !== phrase[phrase.length - 1]) phrase.push(next)
    }
    return phrase
}

export function Quest() {
    const [step, setStep] = useState<Step>("wait")
    const [phrase, setPhrase] = useState<number[]>([])
    const [message, setMessage] = useState("")
    const [listening, setListening] = useState(false)
    const [active, setActive] = useState<number | null>(null) // spot that currently sounds
    const [figure, setFigure] = useState(1) // where the figure stands
    const [solved, setSolved] = useState(false)
    const [misses, setMisses] = useState(0)
    const audio = useRef<AudioContext | null>(null)
    const progress = useRef(0)
    const timers = useRef<number[]>([])
    const firstButton = useRef<HTMLButtonElement>(null)

    // Decide on first render in the browser whether to show the entry screen.
    useEffect(() => {
        let chosen = false
        try {
            chosen = sessionStorage.getItem(KEY) !== null
        } catch {}
        setStep(chosen ? "closed" : "choice")
    }, [])

    // While the overlay is open, the page behind it is inert and does not scroll.
    useEffect(() => {
        const open = step === "choice" || step === "quest"
        const parts = document.querySelectorAll<HTMLElement>("body > header, body > main, body > footer, body > a")
        parts.forEach((el) => (open ? el.setAttribute("inert", "") : el.removeAttribute("inert")))
        document.documentElement.style.overflow = open ? "hidden" : ""
        if (open) firstButton.current?.focus()
        return () => {
            parts.forEach((el) => el.removeAttribute("inert"))
            document.documentElement.style.overflow = ""
        }
    }, [step])

    useEffect(() => {
        const t = timers.current
        return () => t.forEach((id) => window.clearTimeout(id))
    }, [])

    // Lets other parts of the page (the small "Try the experience" link) reopen the quest.
    useEffect(() => {
        const reopen = () => setStep("choice")
        window.addEventListener("cuepoint:open-entry", reopen)
        return () => window.removeEventListener("cuepoint:open-entry", reopen)
    }, [])

    const clearTimers = () => {
        timers.current.forEach((id) => window.clearTimeout(id))
        timers.current = []
    }

    const remember = (value: string) => {
        try {
            sessionStorage.setItem(KEY, value)
        } catch {}
    }

    const beep = useCallback((index: number) => {
        try {
            const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
            audio.current = audio.current ?? new Ctx()
            const ctx = audio.current
            if (ctx.state === "suspended") ctx.resume()
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = "triangle"
            osc.frequency.value = TONES[index]
            const now = ctx.currentTime
            gain.gain.setValueAtTime(0.0001, now)
            gain.gain.exponentialRampToValueAtTime(0.35, now + 0.02)
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7)
            osc.connect(gain).connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.75)
        } catch {
            // No audio available: the figure and the lit spot still show the phrase.
        }
    }, [])

    const flash = useCallback(
        (index: number) => {
            setFigure(index)
            setActive(index)
            beep(index)
            timers.current.push(window.setTimeout(() => setActive(null), 450))
        },
        [beep],
    )

    const play = useCallback(
        (seq: number[]) => {
            progress.current = 0
            setListening(true)
            setMessage(quest.listening)
            seq.forEach((spot, i) => {
                timers.current.push(window.setTimeout(() => flash(spot), 500 + i * 750))
            })
            timers.current.push(
                window.setTimeout(() => {
                    setListening(false)
                    setMessage(quest.yourTurn)
                }, 500 + seq.length * 750),
            )
        },
        [flash],
    )

    const startQuest = () => {
        remember("experience")
        const seq = makePhrase()
        setPhrase(seq)
        setMisses(0)
        setSolved(false)
        setStep("quest")
        // Sound may only start after a click, which this is.
        play(seq)
    }

    const access = () => {
        remember("access")
        setStep("closed")
    }

    const press = (index: number) => {
        if (listening || solved) return
        flash(index)
        if (index === phrase[progress.current]) {
            progress.current += 1
            if (progress.current === phrase.length) {
                clearTimers()
                setActive(null)
                setSolved(true)
                setMessage(quest.solved)
            }
        } else {
            const next = misses + 1
            setMisses(next)
            progress.current = 0
            if (next >= MAX_MISSES) {
                // Never block: after two misses the quest solves itself.
                clearTimers()
                setActive(null)
                setSolved(true)
                setMessage(quest.solved)
            } else {
                setMessage(quest.again)
                timers.current.push(window.setTimeout(() => play(phrase), 900))
            }
        }
    }

    if (step === "wait" || step === "closed") return null

    return (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="entry-title">
            {step === "choice" && (
                <div className={styles.panel}>
                    <p className={styles.label}>{quest.label}</p>
                    <h2 id="entry-title" className={styles.title}>
                        {quest.title}
                    </h2>
                    <p className={styles.text}>{quest.text}</p>
                    <div className={styles.choices}>
                        <button ref={firstButton} type="button" className={`${styles.choice} ${styles.purple}`} onClick={access}>
                            {quest.access}
                        </button>
                        <button type="button" className={`${styles.choice} ${styles.peach}`} onClick={startQuest}>
                            {quest.experience}
                            <span className={styles.hint}>{quest.experienceHint}</span>
                        </button>
                    </div>
                </div>
            )}

            {step === "quest" && (
                <div className={styles.panel}>
                    <h2 id="entry-title" className={styles.title}>
                        {quest.questTitle}
                    </h2>
                    <p className={styles.text}>{quest.questText}</p>

                    <div className={styles.stage}>
                        <span className={styles.figure} style={{ left: `${figure * 25 + 12.5}%` }} aria-hidden="true" />
                        <div className={styles.spots}>
                            {TONES.map((_, i) => (
                                <button
                                    key={i}
                                    ref={i === 0 ? firstButton : undefined}
                                    type="button"
                                    className={`${styles.spot} ${active === i ? styles.lit : ""}`}
                                    onClick={() => press(i)}
                                    disabled={listening || solved}
                                    aria-label={`${quest.positionLabel} ${i + 1} / ${TONES.length}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>

                    <p className={styles.status} role="status" aria-live="polite">
                        {message}
                    </p>
                    <p className={styles.small}>{quest.soundHint}</p>

                    <div className={styles.actions}>
                        {solved ? (
                            <button type="button" className={`${styles.choice} ${styles.purple}`} onClick={() => setStep("closed")}>
                                {quest.open}
                            </button>
                        ) : (
                            <>
                                <button type="button" className={styles.link} onClick={() => play(phrase)} disabled={listening}>
                                    {quest.replay}
                                </button>
                                <button type="button" className={styles.link} onClick={access}>
                                    {quest.skip}
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

/** Small link for the footer area: reopens the entry screen. */
export function TryExperienceLink() {
    return (
        <button
            type="button"
            className={styles.tryLink}
            onClick={() => {
                try {
                    sessionStorage.removeItem(KEY)
                } catch {}
                window.dispatchEvent(new Event("cuepoint:open-entry"))
            }}
        >
            {quest.tryLink}
        </button>
    )
}
