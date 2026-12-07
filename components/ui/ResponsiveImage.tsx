/**
 * <img> with several sizes so phones download smaller files.
 * `src` is the file name without "-<width>.webp", e.g. "/media/img/hero"
 * for hero-800.webp and hero-1460.webp.
 * (Next.js image optimisation is not available in a static export, so the
 * sizes are generated once – see docs/media.md.)
 */
export function ResponsiveImage({
    src,
    widths,
    sizes,
    width,
    height,
    alt,
    className,
    priority = false,
}: {
    src: string
    widths: number[]
    sizes: string
    width: number
    height: number
    alt: string
    className?: string
    priority?: boolean
}) {
    const sorted = [...widths].sort((a, b) => a - b)
    return (
        <img
            src={`${src}-${sorted[sorted.length - 1]}.webp`}
            srcSet={sorted.map((w) => `${src}-${w}.webp ${w}w`).join(", ")}
            sizes={sizes}
            width={width}
            height={height}
            alt={alt}
            className={className}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
        />
    )
}
