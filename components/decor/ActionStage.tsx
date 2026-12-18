"use client"

import { useEffect, useRef, useState } from "react"
import { Bass } from "./Bass"
import styles from "./ActionStage.module.css"

/**
 * Background layer of the "Watch what happens in the room." section.
 *
 * When the top of the section has scrolled up to about the middle of the screen,
 * the hero metronome fades out and the double bass fades in. Scrolling back up
 * reverses it. The switch is a data attribute on <html>, so the hero can react to it.
 */
export function ActionStage() {
    const ref = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => setActive(entry.isIntersecting),
            // "in view" = the section has reached the upper 45 % of the screen
            { rootMargin: "0px 0px -55% 0px", threshold: 0 },
        )
        observer.observe(el)

        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        const root = document.documentElement
        if (active) root.dataset.metronome = "two"
        else delete root.dataset.metronome
        return () => {
            delete root.dataset.metronome
        }
    }, [active])

    return (
        <div ref={ref} className={styles.stage} data-active={active} aria-hidden="true">
            <Bass className={styles.bass} />
        </div>
    )
}
