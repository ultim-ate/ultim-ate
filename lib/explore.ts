export type ExploreLink = { slug: string; name: string; href?: string }

export function exploreHref(link: ExploreLink) {
  return link.href ?? `/exploreaza/${link.slug}`
}

export type ExploreGroup = { label: string; children: ExploreLink[] }

export type ExploreMenuItem = ExploreLink | ExploreGroup

const nostosLinks: ExploreLink[] = [
  { slug: "greek-students-family-travel", name: "Greek Students & Family Travel" },
  { slug: "bucharest-city-break", name: "Bucharest City Break" },
  { slug: "transylvania-echoes", name: "Transylvania Echoes" },
  { slug: "royal-castles", name: "Royal Castles" },
]

const customTripLinks: ExploreLink[] = [
  { slug: "family-adventures", name: "Family Adventures" },
  { slug: "exotic-dreams", name: "Exotic Dreams" },
  { slug: "agapi-getaways", name: "Agapi Getaways" },
  { slug: "solo-and-free", name: "Solo and Free" },
  { slug: "agora-seniors", name: "Agora Seniors" },
]

// Hidden from the menu, but their pages remain reachable by URL.
const hiddenLinks: ExploreLink[] = [
  { slug: "moldavian-heritage", name: "Moldavian Heritage" },
  { slug: "shadows-of-dracula", name: "Shadows of Dracula" },
  { slug: "alpine-ski-escapes", name: "Alpine & Ski Escapes" },
  { slug: "greek-dance-festivals", name: "Greek Dance Festivals" },
  { slug: "philoxenia-journeys", name: "Philoxenia Journeys" },
  { slug: "byzantine-voices", name: "Byzantine Voices" },
  { slug: "gothic-escapes", name: "Gothic Escapes" },
]

export const exploreMenu: ExploreMenuItem[] = [
  { slug: "greek-blue-escapes", name: "Greek Blue Escapes – Vile și Cazări în Grecia" },
  { label: "Nostos – Feel Romania", children: nostosLinks },
  { slug: "odyssey", name: "Odyssey – Imersiune lingvistică în Grecia" },
  { label: "Călătorii personalizate", children: customTripLinks },
  {
    slug: "ghid-greaca-pentru-calatorie",
    name: "Ghid cadou – Greaca pentru călătorie",
    href: "/ghid-greaca-pentru-calatorie",
  },
]

export function isExploreGroup(item: ExploreMenuItem): item is ExploreGroup {
  return "children" in item
}

const allExploreLinks: ExploreLink[] = [
  ...exploreMenu.flatMap((item) => (isExploreGroup(item) ? item.children : [item])).filter((link) => !link.href),
  ...hiddenLinks,
  { slug: "b2b-parteneri", name: "B2B/ Parteneri" },
]

export function getAllExploreLinks() {
  return allExploreLinks
}

export function getExploreLink(slug: string) {
  return allExploreLinks.find((link) => link.slug === slug)
}
