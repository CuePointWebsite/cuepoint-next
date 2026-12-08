import { hero } from "@/content/site"
import { Button } from "@/components/ui/Button"
import { Metronome } from "@/components/decor/Metronome"
import { Heading } from "@/components/ui/Heading"
import { ResponsiveImage } from "@/components/ui/ResponsiveImage"
import styles from "./Hero.module.css"

export function Hero() {
    return (
        <section id="start" className={styles.hero} aria-labelledby="hero-title">
            <div className={`container ${styles.inner}`}>
                <div className={styles.text}>
                    <Heading as="h1" id="hero-title" size="hero">
                        {hero.title}
                    </Heading>
                    <div className={styles.lead}>
                        {hero.text.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                    </div>
                    <div className={styles.buttons}>
                        <Button href={hero.primary.href} variant="purple" className={styles.primary}>
                            {hero.primary.label}
                        </Button>
                        <Button href={hero.secondary.href} variant="peach" className={styles.secondary}>
                            {hero.secondary.label}
                        </Button>
                    </div>
                </div>
                <Metronome className={styles.metronome} />
                <ResponsiveImage
                    className={styles.image}
                    src={hero.image.src}
                    widths={hero.image.widths}
                    width={hero.image.width}
                    height={hero.image.height}
                    sizes="(max-width: 809px) calc(100vw - 48px), 589px"
                    alt={hero.image.alt}
                    priority
                />
            </div>
        </section>
    )
}
