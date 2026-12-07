import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { CourseBackdrop } from "@/components/course-backdrop"
import { GuideDownload } from "@/components/guide-download"
import { greekCourses } from "@/lib/greek-courses"

const languagePrograms = [
  { title: "English for Cambridge Exams", subtitle: "Engleză pentru copii și adolescenți" },
  { title: "Engleză pentru Bacalaureat" },
  { title: "Engleză pentru Admitere", subtitle: "Academia de Poliție și Școlile MAI" },
  { title: "Romanian for Foreigners", subtitle: "Speak Romanian. Live Romania." },
]

const sectionHeadingClass = "text-2xl font-bold text-[var(--culture-heading)] md:text-3xl"
const courseItemClass = "flex flex-col gap-1"
const courseHeadingClass = "flex flex-col text-pretty text-[var(--culture-heading)] md:block"
const courseTitleClass = "text-xl font-bold tracking-wide md:text-2xl"
const courseSubtitleClass = "text-lg font-normal italic tracking-normal md:text-xl"
const courseDescriptionClass = "text-base leading-relaxed"

export const metadata: Metadata = {
  title: "Cursuri limba greacă | Greek Steps",
  description:
    "Cursuri de limba greacă pentru copii, tineri, adulți și seniori, de la nivel A0 până la B1, cu un formator autorizat ANC.",
  openGraph: {
    title: "Cursuri limba greacă | Greek Steps",
    description: "Învață greaca și apropie-te și mai mult de locul pe care îl iubești.",
    siteName: "Greek Steps",
    type: "website",
  },
}

export default function CursuriLimbaGreacaPage() {
  return (
    <>
      <Header solid />
      <main lang="ro" className="relative isolate min-h-screen font-sans font-medium text-[var(--course-text)]">
        <CourseBackdrop />
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 pb-20 pt-40 lg:px-8 lg:pt-52">
          <h1 className={sectionHeadingClass}>Cursuri limba greacă</h1>

          <ul className="flex flex-col gap-8">
            {greekCourses.map((course) => (
              <li key={course.slug}>
                <Link
                  href={`/cursuri-limba-greaca/${course.slug}`}
                  className={`group ${courseItemClass} rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--culture-heading)]`}
                >
                  <h2 className={`${courseHeadingClass} underline-offset-4 group-hover:underline`}>
                    <span lang="el" className={courseTitleClass}>
                      {course.greek}
                    </span>
                    <span className={courseSubtitleClass}>
                      <span aria-hidden="true" className="hidden md:inline">
                        {" - "}
                      </span>
                      {course.translation}
                    </span>
                  </h2>
                  {course.lines.map((line) => (
                    <p key={line} className={courseDescriptionClass}>
                      {line}
                    </p>
                  ))}
                </Link>
              </li>
            ))}
          </ul>

          <section aria-labelledby="pregatire-lingvistica" className="flex flex-col gap-8">
            <h2 id="pregatire-lingvistica" className={sectionHeadingClass}>
              Pregătire lingvistică
            </h2>
            <ul className="flex flex-col gap-8">
              {languagePrograms.map((program) => (
                <li key={program.title} className={courseItemClass}>
                  <h3 className={courseHeadingClass}>
                    <span className={courseTitleClass}>{program.title}</span>
                    {program.subtitle ? (
                      <span className={courseSubtitleClass}>
                        <span aria-hidden="true" className="hidden md:inline">
                          {" - "}
                        </span>
                        {program.subtitle}
                      </span>
                    ) : null}
                  </h3>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="despre-formator" className="flex flex-col gap-4">
            <h2 id="despre-formator" className={sectionHeadingClass}>
              Despre formator
            </h2>
            <p className="text-base leading-relaxed">
              Cursurile sunt susținute de un formator autorizat ANC, licențiată în Geografia Turismului, cu experiență profesională în aviație, pregătire
              psihopedagogică și certificări internaționale Ellinomatheia Thessaloniki, Cambridge, English for Tourism, TESOL/TEFL și TEYL.
            </p>
            <div className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-lg shadow-md">
              <Image
                src="/images/formator-2.png"
                alt="Portret al formatoarei Greek Steps, într-o ținută albastru cu alb cu motive grecești"
                fill
                sizes="(min-width: 768px) 384px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <p className="text-base leading-relaxed">
              Lecțiile combină experiența în predarea limbilor străine cu materiale proprii, exerciții interactive și
              resurse autentice, adaptate vârstei, nivelului și obiectivelor fiecărui cursant.
            </p>

            <Image
              src="/images/carti-greaca.jpeg"
              alt="Manuale de limba greacă: Ελληνικά Τώρα, Ελληνικά για σας, Ταξίδι στην Ελλάδα și un dicționar elen-român"
              width={2048}
              height={1536}
              sizes="(min-width: 896px) 832px, 100vw"
              className="h-auto w-full rounded-lg shadow-md"
            />

            <div className="flex flex-col gap-1 text-base leading-relaxed lining-nums">

              <p className="text-pretty">
                Informații și înscrieri –{" "}
                <a href="mailto:contact@greeksteps.ro" className="underline underline-offset-4">
                  contact@greeksteps.ro
                </a>
              </p>
            </div>
          </section>

          <section aria-labelledby="scoli-sezon" className="mt-10 flex flex-col gap-4 md:mt-16">
            <h2 id="scoli-sezon" className="flex flex-col text-xl font-semibold text-[var(--culture-heading)] md:text-2xl">
              <span>Winter School</span>
              <span>Summer School</span>
            </h2>
            <p className="text-pretty text-base leading-relaxed">
              Pregătim ieșiri atipice, ateliere urbane, drumeții lejere de weekend, create pentru deconectare, conexiune
              și exersarea limbilor străine.
            </p>
            <p className="text-base leading-relaxed">În curând – Noi programe de grup</p>
          </section>

          <div className="flex flex-col gap-8">
            <GuideDownload
              id="mini-ghid"
              heading="Înveți limba greacă la gimnaziu sau la liceu?"
              description="Am pregătit un mini-ghid gratuit pentru recapitulare: alfabet, articole, pronume, verbe, numere, ora și expresii utile."
              greekTitle="ΜΑΖΙ ΣΤΑ ΕΛΛΗΝΙΚΑ"
              cover={{
                src: "/images/cover-mazi-sta-ellinika.png",
                width: 1688,
                height: 2388,
                alt: "Coperta mini-ghidului ΜΑΖΙ ΣΤΑ ΕΛΛΗΝΙΚΑ, cu steagul Greciei deasupra unui sat alb cu cupole albastre",
              }}
              file="/files/mazi-sta-ellinika-mini-ghid.pdf"
              downloadName="MAZI-STA-ELLINIKA-mini-ghid.pdf"
            />
            <GuideDownload
              id="ghid-calatorii"
              heading="Pleci în Grecia?"
              description="Un mini-ghid gratuit cu expresii utile pentru călătorie: la aeroport, la hotel, la restaurant, pe plajă, în transport și la cumpărături."
              greekTitle="ΕΛΛΗΝΙΚΑ ΓΙΑ ΤΟ ΤΑΞΙΔΙ"
              cover={{
                src: "/images/cover-ellinika-gia-to-taxidi.png",
                width: 811,
                height: 1146,
                alt: "Coperta mini-ghidului ΕΛΛΗΝΙΚΑ ΓΙΑ ΤΟ ΤΑΞΙΔΙ, cu un apus deasupra mării Egee",
              }}
              file="/files/ellinika-gia-to-taxidi-mini-ghid.pdf"
              downloadName="ELLINIKA-GIA-TO-TAXIDI-mini-ghid.pdf"
            />
          </div>
        </div>
      </main>
    </>
  )
}
