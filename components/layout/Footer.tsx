import { site } from "@/content/site"
import styles from "./Footer.module.css"

export function Footer() {
    // the year is set when the site is built
    const year = new Date().getFullYear()
    return (
        <footer className={styles.footer}>
            <p>© {year} {site.name}</p>
            <p>{site.tagline}</p>
            <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
        </footer>
    )
}
