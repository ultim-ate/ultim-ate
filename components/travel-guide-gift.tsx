import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { CourseBackdrop } from "@/components/course-backdrop"

export type GuideLocale = "ro" | "en" | "el"

const GREEK_TITLE = "ΕΛΛΗΝΙΚΑ ΓΙΑ ΤΟ ΤΑΞΙΔΙ"
const PATH = "/ghid-greaca-pentru-calatorie"

export const guidePaths: Record<GuideLocale, string> = {
  ro: PATH,
  en: `/en${PATH}`,
  el: `/el${PATH}`,
}

const content: Record<
  GuideLocale,
  {
    subtitle: string
    metaTitle: string
    metaDescription: string
    lead: string
    intro: string
    paragraphs: string[]
    gift: string
    culture: string
    notBookedHeading: string
    notBooked: string
    cta: string
    ctaNote: string
    coverAlt: string
    languageNav: string
  }
> = {
  ro: {
    subtitle: "Greaca pentru călătorie",
    metaTitle: "Ghid cadou – Greaca pentru călătorie | Greek Steps",
    metaDescription:
      "Mini-ghid practic de limba greacă cu expresii utile pentru vacanța în Grecia, oferit cadou turiștilor Greek Steps.",
    lead: "Pleci în Grecia?",
    intro: "Vacanța devine și mai frumoasă atunci când poți spune câteva cuvinte în limba locului!",
    paragraphs: [
      "Am pregătit un mini-ghid practic de limba greacă, cu expresii utile la aeroport, la hotel, la restaurant, pe plajă, în mijloacele de transport și la cumpărături.",
    ],
    gift: "Un cadou special pentru turiștii care rezervă o vacanță în Grecia prin Greek Steps!",
    culture:
      "Descoperă Grecia dincolo de peisaje și apropie-te de cultura locală prin câteva expresii simple, care îți vor face călătoria mai plăcută.",
    notBookedHeading: "Încă nu ai rezervat vacanța în Grecia?",
    notBooked:
      "De la vile cochete pe litoral până la sejururi pe insulele grecești, Greek Steps te ajută să descoperi vacanța potrivită preferințelor tale.",
    cta: "CERE O OFERTĂ DE VACANȚĂ",
    ctaNote: "Serviciu disponibil în curând",
    coverAlt: "Coperta mini-ghidului ΕΛΛΗΝΙΚΑ ΓΙΑ ΤΟ ΤΑΞΙΔΙ, cu un apus deasupra mării Egee",
    languageNav: "Alege limba paginii",
  },
  en: {
    subtitle: "Greek for travellers",
    metaTitle: "Gift guide – Greek for travellers | Greek Steps",
    metaDescription:
      "A practical Greek mini-guide with useful phrases for your holiday in Greece, offered as a gift to Greek Steps travellers.",
    lead: "Heading to Greece?",
    intro: "A holiday becomes even more special when you can say a few words in the local language!",
    paragraphs: [
      "We have put together a practical Greek mini-guide with useful phrases for the airport, the hotel, the restaurant, the beach, public transport and shopping.",
    ],
    gift: "A special gift for travellers who book a holiday in Greece through Greek Steps!",
    culture:
      "Discover Greece beyond its landscapes and get closer to the local culture through a few simple phrases that will make your trip even more enjoyable.",
    notBookedHeading: "Haven’t booked your holiday in Greece yet?",
    notBooked:
      "From charming seaside villas to stays on the Greek islands, Greek Steps helps you find the holiday that suits you best.",
    cta: "REQUEST A HOLIDAY OFFER",
    ctaNote: "Service coming soon",
    coverAlt: "Cover of the ΕΛΛΗΝΙΚΑ ΓΙΑ ΤΟ ΤΑΞΙΔΙ mini-guide, with a sunset over the Aegean Sea",
    languageNav: "Choose page language",
  },
  el: {
    subtitle: "Ελληνικά για ταξιδιώτες",
    metaTitle: "Δώρο οδηγός – Ελληνικά για το ταξίδι | Greek Steps",
    metaDescription:
      "Πρακτικός μίνι οδηγός ελληνικών με χρήσιμες φράσεις για τις διακοπές σας στην Ελλάδα, δώρο για τους ταξιδιώτες της Greek Steps.",
    lead: "Ταξιδεύετε στην Ελλάδα;",
    intro: "Οι διακοπές γίνονται ακόμη πιο όμορφες όταν μπορείτε να πείτε λίγες λέξεις στη γλώσσα του τόπου!",
    paragraphs: [
      "Ετοιμάσαμε έναν πρακτικό μίνι οδηγό ελληνικών, με χρήσιμες εκφράσεις για το αεροδρόμιο, το ξενοδοχείο, το εστιατόριο, την παραλία, τα μέσα μεταφοράς και τα ψώνια.",
    ],
    gift: "Ένα ξεχωριστό δώρο για όσους κλείνουν τις διακοπές τους στην Ελλάδα μέσω της Greek Steps!",
    culture:
      "Ανακαλύψτε την Ελλάδα πέρα από τα τοπία της και έρθετε πιο κοντά στον τοπικό πολιτισμό με μερικές απλές φράσεις που θα κάνουν το ταξίδι σας ακόμη πιο ευχάριστο.",
    notBookedHeading: "Δεν έχετε κλείσει ακόμη τις διακοπές σας στην Ελλάδα;",
    notBooked:
      "Από γοητευτικές βίλες δίπλα στη θάλασσα μέχρι διαμονή στα ελληνικά νησιά, η Greek Steps σας βοηθά να βρείτε τις διακοπές που σας ταιριάζουν.",
    cta: "ΖΗΤΗΣΤΕ ΠΡΟΣΦΟΡΑ ΔΙΑΚΟΠΩΝ",
    ctaNote: "Η υπηρεσία θα είναι σύντομα διαθέσιμη",
    coverAlt: "Εξώφυλλο του μίνι οδηγού ΕΛΛΗΝΙΚΑ ΓΙΑ ΤΟ ΤΑΞΙΔΙ, με ηλιοβασίλεμα πάνω από το Αιγαίο",
    languageNav: "Επιλέξτε γλώσσα σελίδας",
  },
}

const languageLabels: Record<GuideLocale, string> = { ro: "RO", en: "EN", el: "EL" }

export function guideMetadata(locale: GuideLocale): Metadata {
  const text = content[locale]
  return {
    title: text.metaTitle,
    description: text.metaDescription,
    alternates: {
      canonical: guidePaths[locale],
      languages: {
        "ro-RO": guidePaths.ro,
        en: guidePaths.en,
        el: guidePaths.el,
        "x-default": guidePaths.ro,
      },
    },
    openGraph: {
      title: text.metaTitle,
      description: text.metaDescription,
      siteName: "Greek Steps",
      type: "website",
      images: ["/images/cover-ellinika-gia-to-taxidi.png"],
    },
  }
}

export function TravelGuideGift({ locale }: { locale: GuideLocale }) {
  const text = content[locale]
  const isTranslated = locale !== "ro"

  return (
    <>
      <Header solid />
      <main
        lang={locale}
        translate={isTranslated ? "no" : undefined}
        className={`relative isolate min-h-screen font-sans font-medium text-[var(--course-text)] ${isTranslated ? "notranslate" : ""}`}
      >
        <CourseBackdrop />
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 pb-20 pt-40 lg:px-8 lg:pt-52">
          <nav aria-label={text.languageNav} className="notranslate flex justify-end" translate="no">
            <ul className="flex items-center gap-1 rounded-full bg-background/70 p-1 text-sm font-semibold shadow-sm">
              {(Object.keys(guidePaths) as GuideLocale[]).map((code) => (
                <li key={code}>
                  <Link
                    href={guidePaths[code]}
                    hrefLang={code}
                    aria-current={code === locale ? "page" : undefined}
                    className={`block rounded-full px-3 py-1 transition-colors ${
                      code === locale
                        ? "bg-[var(--culture-heading)] text-background"
                        : "text-[var(--culture-heading)] hover:bg-[var(--culture-heading)]/10"
                    }`}
                  >
                    {languageLabels[code]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className="flex flex-col gap-8 rounded-lg border border-[var(--culture-heading)]/20 bg-background/70 p-6 shadow-md md:flex-row md:items-start md:gap-10 md:p-10">
            <div className="w-48 shrink-0 self-center sm:w-56 md:w-64 md:self-start">
              <Image
                src="/images/cover-ellinika-gia-to-taxidi.png"
                alt={text.coverAlt}
                width={811}
                height={1146}
                sizes="(min-width: 768px) 256px, 224px"
                priority
                className="h-auto w-full rounded-sm shadow-lg"
              />
            </div>

            <div className="flex flex-col gap-5">
              <h1 className="flex flex-col gap-2 text-[var(--culture-heading)]">
                <span lang="el" translate="no" className="notranslate text-2xl font-bold tracking-widest md:text-3xl">
                  {GREEK_TITLE}
                </span>
                <span className="text-xl font-normal italic md:text-2xl">{text.subtitle}</span>
              </h1>

              <p className="text-xl font-bold text-[var(--culture-heading)] md:text-2xl">{text.lead}</p>
              <p className="text-pretty text-base leading-relaxed md:text-lg">{text.intro}</p>
              {text.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-pretty text-base leading-relaxed md:text-lg">
                  {paragraph}
                </p>
              ))}
              <p className="text-pretty text-base font-bold leading-relaxed text-[var(--culture-heading)] md:text-lg">
                {text.gift}
              </p>
              <p className="text-pretty text-base leading-relaxed md:text-lg">{text.culture}</p>
            </div>
          </article>

          <section
            aria-labelledby="ghid-oferta"
            className="flex flex-col items-start gap-4 rounded-lg border border-[var(--culture-heading)]/20 bg-background/70 p-6 shadow-md md:p-10"
          >
            <h2 id="ghid-oferta" className="text-balance text-xl font-bold text-[var(--culture-heading)] md:text-2xl">
              {text.notBookedHeading}
            </h2>
            <p className="text-pretty text-base leading-relaxed md:text-lg">{text.notBooked}</p>
            <div className="flex flex-col items-start gap-2">
              <span
                aria-disabled="true"
                className="inline-flex cursor-default items-center rounded-md bg-[var(--culture-heading)]/60 px-6 py-3 text-sm font-bold tracking-wider text-background"
              >
                {text.cta}
              </span>
              <span className="text-sm italic">{text.ctaNote}</span>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
