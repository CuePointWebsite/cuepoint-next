"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { announcePlay, onOtherPlay } from "./playCoordinator"
import { VideoProgressBar } from "./VideoProgressBar"
import styles from "./VideoCard.module.css"

/**
 * Video with a poster image and a round play button (no browser controls).
 *
 * variant "inline"  – "CuePoint in action": video fills the card, click to pause.
 * variant "framed"  – "Why it works" cards: video on black, with a control bar
 *                     (progress bar + pause button) while playing.
 *
 * Behaviour copied from the Framer site:
 *  - only one video plays at a time (see playCoordinator.ts)
 *  - after pausing, the current frame stays visible
 *  - when a video ends, the poster comes back
 *
 * Added: while a video plays and its card scrolls out of view, it glides into a
 * small fixed window on the edge it left through (top when scrolling down,
 * bottom when scrolling up). Starting another video fades the docked one out.
 */
export function VideoCard({
    src,
    poster,
    posterSrcSet,
    title,
    variant = "inline",
    className = "",
}: {
    src: string
    poster: string
    posterSrcSet?: string
    title: string
    variant?: "inline" | "framed"
    className?: string
}) {
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const [started, setStarted] = useState(false)
    const [playing, setPlaying] = useState(false)
    const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null)
    const cardRef = useRef<HTMLDivElement | null>(null)
    const stageRef = useRef<HTMLDivElement | null>(null)
    const [visible, setVisible] = useState(true)
    const [side, setSide] = useState<"top" | "bottom">("bottom")
    const [fading, setFading] = useState(false)
    const fadeTimer = useRef<number | undefined>(undefined)
    const lastDockRect = useRef<DOMRect | null>(null)

    // Playing but scrolled out of view -> the video stays as a small fixed window.
    const docked = playing && !visible

    useEffect(() => {
        const el = cardRef.current
        if (!el) return
        const io = new IntersectionObserver(
            ([entry]) => {
                // The card left through the top edge (scrolling down) or the bottom edge (scrolling up).
                setSide(entry.boundingClientRect.top < 0 ? "top" : "bottom")
                setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.95)
            },
            { threshold: [0, 0.95, 1] },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    // Glide between the card and the docked window. Every frame we measure where the
    // stage would sit without any transform and move it from the start box to there,
    // so the glide keeps up with the page while it is still scrolling.
    const wasDocked = useRef(false)
    const glideFrame = useRef(0)
    useLayoutEffect(() => {
        const stage = stageRef.current
        const card = cardRef.current
        if (!stage || !card || wasDocked.current === docked) return
        wasDocked.current = docked
        cancelAnimationFrame(glideFrame.current)
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        stage.style.transformOrigin = "top left"
        stage.style.transform = "none"
        if (docked) lastDockRect.current = stage.getBoundingClientRect()
        const fixedStart = docked ? null : lastDockRect.current
        const duration = 650
        const t0 = performance.now()

        const frame = (now: number) => {
            const p = Math.min((now - t0) / duration, 1)
            const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2 // ease in-out cubic
            stage.style.transform = "none"
            const to = stage.getBoundingClientRect()
            const from = fixedStart ?? card.getBoundingClientRect()
            if (p < 1 && to.width && from.width) {
                // Interpolate the box in place, then express it as a transform of the resting box.
                const w = from.width + (to.width - from.width) * e
                const h = from.height + (to.height - from.height) * e
                const x = from.left + (to.left - from.left) * e
                const y = from.top + (to.top - from.top) * e
                stage.style.transform = `translate(${x - to.left}px, ${y - to.top}px) scale(${w / to.width}, ${h / to.height})`
                glideFrame.current = requestAnimationFrame(frame)
            } else {
                stage.style.transform = ""
                stage.style.transformOrigin = ""
            }
        }
        frame(t0)
    }, [docked])
    useEffect(() => () => cancelAnimationFrame(glideFrame.current), [])

    // Another video started: a docked window fades out first, then pauses.
    const dockedRef = useRef(false)
    dockedRef.current = docked
    useEffect(
        () =>
            onOtherPlay(
                () => videoRef.current,
                () => {
                    const v = videoRef.current
                    if (!v) return
                    if (!dockedRef.current) return v.pause()
                    setFading(true)
                    window.clearTimeout(fadeTimer.current)
                    fadeTimer.current = window.setTimeout(() => {
                        v.pause()
                        setFading(false)
                    }, 400)
                },
            ),
        [],
    )
    useEffect(() => () => window.clearTimeout(fadeTimer.current), [])

    const play = () => {
        const v = videoRef.current
        if (!v) return
        setStarted(true)
        void v.play().catch(() => setPlaying(false))
    }
    const pause = () => videoRef.current?.pause()
    const toggle = () => (videoRef.current?.paused ? play() : pause())

    return (
        <div ref={cardRef} className={`${styles.card} ${styles[variant]} ${started ? styles.started : ""} ${className}`}>
            <div
                ref={stageRef}
                className={`${styles.stage} ${docked ? `${styles.docked} ${side === "top" ? styles.dockTop : ""}` : ""} ${fading ? styles.fading : ""}`}
            >
            <video
                ref={(el) => {
                    videoRef.current = el
                    setVideoEl(el)
                }}
                className={styles.video}
                src={src}
                playsInline
                preload="none"
                aria-label={title}
                onPlay={(e) => {
                    setPlaying(true)
                    announcePlay(e.currentTarget)
                }}
                onPause={() => setPlaying(false)}
                onEnded={(e) => {
                    setPlaying(false)
                    setStarted(false)
                    e.currentTarget.currentTime = 0
                }}
                onClick={started ? toggle : undefined}
            />

            {!started && (
                <img
                    className={styles.poster}
                    src={poster}
                    srcSet={posterSrcSet}
                    sizes={variant === "framed" ? "(max-width: 809px) 100vw, 644px" : "(max-width: 809px) 100vw, 454px"}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onClick={play}
                />
            )}

            {variant === "framed" && started && (
                <div className={styles.controls}>
                    <div className={styles.progress}>
                        <VideoProgressBar video={videoEl} label={`Progress: ${title}`} />
                    </div>
                </div>
            )}

            <button
                type="button"
                className={styles.playButton}
                onClick={toggle}
                aria-label={playing ? `Pause video: ${title}` : `Play video: ${title}`}
                hidden={variant === "inline" && playing}
            >
                {playing ? <PauseIcon /> : <PlayIcon />}
            </button>

            {docked && (
                <button type="button" className={styles.closeButton} onClick={pause} aria-label={`Close video: ${title}`}>
                    ×
                </button>
            )}
            </div>
        </div>
    )
}

function PlayIcon() {
    return (
        <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
            <path d="M2 1.8v16.4a1 1 0 0 0 1.5.86l13.4-8.2a1 1 0 0 0 0-1.72L3.5.94A1 1 0 0 0 2 1.8Z" fill="currentColor" />
        </svg>
    )
}

function PauseIcon() {
    return (
        <svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true">
            <rect x="1" y="1" width="5" height="18" rx="1.5" fill="currentColor" />
            <rect x="10" y="1" width="5" height="18" rx="1.5" fill="currentColor" />
        </svg>
    )
}
