import { contact, cta } from "@/content/site"
import { Button } from "@/components/ui/Button"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Heading } from "@/components/ui/Heading"
import { ResponsiveImage } from "@/components/ui/ResponsiveImage"
import { Section } from "@/components/ui/Section"
import styles from "./Contact.module.css"

export function Contact() {
    return (
        <Section id="contact" tone="peach" spacing="large" labelledBy="contact-title">
            <div className={styles.grid}>
                <div className={styles.text}>
                    <Eyebrow tone="yellow" bold>
                        {contact.label}
                    </Eyebrow>
                    <Heading id="contact-title">{contact.title}</Heading>
                    <p className={styles.lead}>{contact.text}</p>
                    <a href={cta.href} className={styles.button}>
                        {cta.label}
                    </a>
                </div>
                <ResponsiveImage
                    className={styles.image}
                    src={contact.image.src}
                    widths={contact.image.widths}
                    width={contact.image.width}
                    height={contact.image.height}
                    sizes="(max-width: 1199px) calc(100vw - 48px), 480px"
                    alt={contact.image.alt}
                />
            </div>
        </Section>
    )
}
