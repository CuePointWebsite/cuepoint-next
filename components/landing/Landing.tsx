import { landing } from "@/content/site"
import { Logo } from "@/components/ui/Logo"
import styles from "./Landing.module.css"

/** The landing page: logo, one line, one button into the site. */
export function Landing() {
    return (
        <main id="main" className={styles.landing}>
            <div className={styles.inner}>
                <h1 className={styles.heading}>
                    <Logo className={styles.logo} />
                    <span className={styles.line}>{landing.line}</span>
                </h1>
                <a href={landing.button.href} className={styles.button}>
                    {landing.button.label}
                    <span className={styles.arrow} aria-hidden="true">
                        →
                    </span>
                </a>
            </div>
        </main>
    )
}
