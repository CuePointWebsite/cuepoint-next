"use client"

import { useState } from "react"
import styles from "./YouTubeFacade.module.css"

/**
 * Shows a preview image first. YouTube is only loaded after a click
 * (privacy-friendly youtube-nocookie.com, and the page loads faster).
 */
export function YouTubeFacade({ id, title, poster }: { id: string; title: string; poster: string }) {
    const [active, setActive] = useState(false)
    return (
        <div className={styles.frame}>
            {active ? (
                <iframe
                    className={styles.iframe}
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                />
            ) : (
                <button type="button" className={styles.facade} onClick={() => setActive(true)} aria-label={`Play video: ${title}`}>
                    <img
                        src={`${poster}-1280.webp`}
                        srcSet={`${poster}-700.webp 700w, ${poster}-1280.webp 1280w`}
                        sizes="(max-width: 809px) 100vw, 1120px"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width={1280}
                        height={720}
                    />
                    <span className={styles.play} aria-hidden="true">
                        <svg width="68" height="48" viewBox="0 0 68 48">
                            <path d="M66.5 7.7a8.6 8.6 0 0 0-6-6C55.2.2 34 .2 34 .2s-21.2 0-26.5 1.5a8.6 8.6 0 0 0-6 6C0 13 0 24 0 24s0 11 1.5 16.3a8.6 8.6 0 0 0 6 6C12.8 47.8 34 47.8 34 47.8s21.2 0 26.5-1.5a8.6 8.6 0 0 0 6-6C68 35 68 24 68 24s0-11-1.5-16.3Z" fill="#212121" fillOpacity="0.8" />
                            <path d="M45 24 27 14v20" fill="#fff" />
                        </svg>
                    </span>
                    <span className={styles.notice}>Plays from YouTube</span>
                </button>
            )}
        </div>
    )
}
