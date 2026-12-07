"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import styles from "./VideoProgressBar.module.css"

/**
 * Thin progress bar you can click or drag to jump in the video.
 * Ported from the Framer code component VideoProgressBar.tsx
 * (CuePointWebsite/CuePointWebsite). Differences: it gets the video directly
 * instead of searching the page for one, and Framer's property controls are
 * replaced by normal props. It is also keyboard accessible (arrow keys).
 */
export function VideoProgressBar({
    video,
    trackColor = "rgba(245, 245, 245, 0.28)",
    progressColor = "#FFE2B6",
    playheadColor = "#FFE2B6",
    trackHeight = 2,
    playheadSize = 16,
    label = "Video progress",
}: {
    video: HTMLVideoElement | null
    trackColor?: string
    progressColor?: string
    playheadColor?: string
    trackHeight?: number
    playheadSize?: number
    label?: string
}) {
    const stripRef = useRef<HTMLDivElement | null>(null)
    const rafRef = useRef<number | null>(null)
    const scrubbing = useRef(false)
    const pointerId = useRef<number | null>(null)
    const [progress, setProgress] = useState(0)
    const [duration, setDuration] = useState(0)
    const [isScrubbing, setIsScrubbing] = useState(false)

    const update = useCallback(() => {
        if (!video || scrubbing.current) return
        const d = Number.isFinite(video.duration) ? video.duration : 0
        setDuration(d)
        setProgress(d > 0 ? Math.min(1, Math.max(0, video.currentTime / d)) : 0)
    }, [video])

    // follow the video smoothly while it plays
    useEffect(() => {
        if (!video) return
        const tick = () => {
            update()
            rafRef.current = !video.paused && !video.ended ? requestAnimationFrame(tick) : null
        }
        const start = () => {
            if (rafRef.current === null) rafRef.current = requestAnimationFrame(tick)
        }
        const events = ["timeupdate", "durationchange", "loadedmetadata", "seeked", "pause", "ended"] as const
        events.forEach((e) => video.addEventListener(e, update))
        video.addEventListener("play", start)
        update()
        if (!video.paused) start()
        return () => {
            events.forEach((e) => video.removeEventListener(e, update))
            video.removeEventListener("play", start)
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
            rafRef.current = null
        }
    }, [video, update])

    const seekTo = useCallback(
        (fraction: number) => {
            if (!video) return
            const d = Number.isFinite(video.duration) ? video.duration : 0
            if (d <= 0) return
            const f = Math.max(0, Math.min(1, fraction))
            video.currentTime = d * f
            setProgress(f)
        },
        [video]
    )

    const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
        const b = stripRef.current?.getBoundingClientRect()
        if (b && b.width > 0) seekTo((e.clientX - b.left) / b.width)
    }

    const end = () => {
        pointerId.current = null
        scrubbing.current = false
        setIsScrubbing(false)
        update()
    }

    const stripHeight = Math.max(playheadSize, trackHeight)

    return (
        <div
            ref={stripRef}
            className={styles.strip}
            style={{ height: stripHeight, cursor: isScrubbing ? "grabbing" : "grab" }}
            role="slider"
            tabIndex={0}
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(progress * duration)}
            aria-valuetext={`${Math.round(progress * duration)} of ${Math.round(duration)} seconds`}
            onPointerDown={(e) => {
                e.preventDefault()
                pointerId.current = e.pointerId
                scrubbing.current = true
                setIsScrubbing(true)
                e.currentTarget.setPointerCapture?.(e.pointerId)
                fromPointer(e)
            }}
            onPointerMove={(e) => {
                if (scrubbing.current && pointerId.current === e.pointerId) fromPointer(e)
            }}
            onPointerUp={(e) => {
                if (pointerId.current !== e.pointerId) return
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
                end()
            }}
            onPointerCancel={end}
            onLostPointerCapture={() => pointerId.current !== null && end()}
            onKeyDown={(e) => {
                if (!duration) return
                const step = 5 / duration
                if (e.key === "ArrowRight") seekTo(progress + step)
                else if (e.key === "ArrowLeft") seekTo(progress - step)
                else return
                e.preventDefault()
            }}
            onClick={(e) => e.stopPropagation()}
        >
            <div
                className={styles.track}
                style={{
                    top: (stripHeight - trackHeight) / 2,
                    height: trackHeight,
                    borderRadius: trackHeight / 2,
                    background: trackColor,
                }}
            >
                <div style={{ width: `${progress * 100}%`, height: "100%", background: progressColor }} />
            </div>
            <div
                className={styles.playhead}
                style={{
                    left: `calc(${progress * 100}% - ${progress * playheadSize}px)`,
                    width: playheadSize,
                    height: playheadSize,
                    background: playheadColor,
                }}
            />
        </div>
    )
}
