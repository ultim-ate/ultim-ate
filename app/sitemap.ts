import type { MetadataRoute } from "next"
import { exploreMenu, isExploreGroup } from "@/lib/explore"
import { footerPages } from "@/lib/footer-pages"
import { greekCourses } from "@/lib/greek-courses"

const baseUrl = "https://greeksteps.ro"

const staticRoutes = [
  "/",
  "/din-calatoriile-mele",
  "/grecia-altfel",
  "/grecia-altfel/7-curiozitati-cu-parfum-elen",
  "/grecia-altfel/arome-sub-soarele-greciei",
  "/grecia-altfel/ceai-de-munte",
  "/grecia-altfel/farfurii-sparte",
  "/grecia-altfel/greaca-pentru-calatorie",
  "/grecia-altfel/greek-cats",
  "/grecia-altfel/mastiha",
  "/grecia-altfel/traditii-care-merg-mai-departe",
  "/cursuri-limba-greaca",
  "/en/ghid-greaca-pentru-calatorie",
  "/el/ghid-greaca-pentru-calatorie",
  "/rhodos",
  "/contact",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const exploreRoutes = [
    ...exploreMenu.flatMap((item) => (isExploreGroup(item) ? item.children : [item])),
    { slug: "b2b-parteneri" },
  ].map((link) => ("href" in link && link.href ? link.href : `/exploreaza/${link.slug}`))

  const courseRoutes = greekCourses.map((course) => `/cursuri-limba-greaca/${course.slug}`)
  const infoRoutes = footerPages.filter((page) => !page.href).map((page) => `/info/${page.slug}`)

  const lastModified = new Date()

  return [...staticRoutes, ...exploreRoutes, ...courseRoutes, ...infoRoutes].map((path) => ({
    url: `${baseUrl}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }))
}
