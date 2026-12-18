import type { MetadataRoute } from "next"
import { site } from "@/content/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
        { url: `${site.url}/explore/`, changeFrequency: "monthly", priority: 0.9 },
        { url: `${site.url}/science/`, changeFrequency: "monthly", priority: 0.7 },
    ]
}
