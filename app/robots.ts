import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://greeksteps.ro/sitemap.xml",
    host: "https://greeksteps.ro",
  }
}
