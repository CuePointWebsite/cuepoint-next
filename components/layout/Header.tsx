"use client"

import { useEffect, useId, useState } from "react"
import { cta, nav, pages } from "@/content/site"
import { Button } from "@/components/ui/Button"
import { Logo } from "@/components/ui/Logo"
import styles from "./Header.module.css"

/**
 * Fixed header. Desktop: logo, links, button.
 * Tablet + mobile: logo and a menu button that opens the links.
 */
export function Header() {
    const [open, setOpen] = useState(false)
    const menuId = useId()

    // close the menu with Escape, and when the screen gets wide again
    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
        const mq = window.matchMedia("(min-width: 1200px)")
        const onResize = () => mq.matches && setOpen(false)
        window.addEventListener("keydown", onKey)
        mq.addEventListener("change", onResize)
        return () => {
            window.removeEventListener("keydown", onKey)
            mq.removeEventListener("change", onResize)
        }
    }, [open])

    return (
        <header className={`${styles.header} ${open ? styles.open : ""}`}>
            <div className={styles.bar}>
                <a href={`${pages.explore}#start`} className={styles.home} aria-label="CuePoint – to the top of the main page" onClick={() => setOpen(false)}>
                    <Logo />
                </a>

                <nav className={styles.desktopNav} aria-label="Main">
                    <ul>
                        {nav.map((item) => (
                            <li key={item.href}>
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Button href={cta.href} variant="peach" size="header" className={styles.desktopCta}>
                    {cta.label}
                </Button>

                <button
                    type="button"
                    className={styles.menuButton}
                    aria-expanded={open}
                    aria-controls={menuId}
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen((o) => !o)}
                >
                    <span className={styles.burger} aria-hidden="true">
                        <span />
                        <span />
                        <span />
                    </span>
                </button>
            </div>

            <div id={menuId} className={styles.panel} hidden={!open}>
                <nav aria-label="Main (mobile)">
                    <ul>
                        {nav.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} onClick={() => setOpen(false)}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <Button href={cta.href} variant="peach" size="header" className={styles.panelCta}>
                    {cta.label}
                </Button>
            </div>
        </header>
    )
}
