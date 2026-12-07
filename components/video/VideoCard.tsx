"use client"

import { useEffect, useRef, useState } from "react"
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

    useEffect(() => onOtherPlay(() => videoRef.current, () => videoRef.current?.pause()), [])

    const play = () => {
        const v = videoRef.current
        if (!v) return
        setStarted(true)
        void v.play().catch(() => setPlaying(false))
    }
    const pause = () => videoRef.current?.pause()
    const toggle = () => (videoRef.current?.paused ? play() : pause())

    return (
        <div className={`${styles.card} ${styles[variant]} ${started ? styles.started : ""} ${className}`}>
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
