"use client"

import { useId, useState } from "react"
import styles from "./TopicAccordion.module.css"

export type TopicColor = "peach" | "purple" | "yellow" | "lavender" | "terracotta" | "salmon"

/** A coloured topic box that opens to show a short text. Without text it is a plain box. */
export function TopicAccordion({
    number,
    title,
    text,
    color,
}: {
    number?: string
    title: string
    text?: string
    color: TopicColor
}) {
    const [open, setOpen] = useState(false)
    const panelId = useId()
    const hasText = Boolean(text && text.trim())

    const heading = (
        <>
            {hasText && <Chevron open={open} />}
            {number && <span className={styles.number}>{number}</span>}
            <span className={styles.title}>{title}</span>
        </>
    )

    return (
        <div className={`${styles.item} ${styles[color]} ${open ? styles.open : ""}`}>
            <h3 className={styles.heading}>
                {hasText ? (
                    <button
                        type="button"
                        className={styles.trigger}
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpen((o) => !o)}
                    >
                        {heading}
                    </button>
                ) : (
                    <span className={styles.trigger}>{heading}</span>
                )}
            </h3>
            {hasText && (
                <div id={panelId} className={styles.panel} role="region" aria-hidden={!open}>
                    <div className={styles.panelInner}>
                        <p>{text}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

function Chevron({ open }: { open: boolean }) {
    return (
        <svg className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M6 8l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}
