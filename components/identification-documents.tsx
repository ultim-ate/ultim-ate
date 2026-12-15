import Image from "next/image"

type DocumentImage = { src: string; alt: string; width: number; height: number }

const brevet: DocumentImage = {
  src: "/images/documente/brevet-manager-turism.jpeg",
  alt: "Brevet de Turism – Manager în activitatea de turism, eliberat de Autoritatea Națională pentru Turism pe numele Anton Liana",
  width: 1446,
  height: 2048,
}

const registrationCertificate: DocumentImage = {
  src: "/images/documente/certificat-inregistrare-onrc.jpeg",
  alt: "Certificat de înregistrare ONRC pentru GREEK STEPS S.R.L., CUI 55171636, activitatea principală 7911 – Activități ale agențiilor turistice",
  width: 1200,
  height: 848,
}

const certificates: DocumentImage[] = [
  {
    src: "/images/documente/diploma-iata-uftaa.jpg",
    alt: "Diplomă IATA/UFTAA Foundation & EBT Course, Montreal, septembrie 2004, acordată Lianei Anton",
    width: 1494,
    height: 1052,
  },
  {
    src: "/images/documente/certificat-iata-bsp.jpeg",
    alt: "Certificat IATA BSP Training, IDFS Romania, mai 2004",
    width: 2048,
    height: 1457,
  },
  {
    src: "/images/documente/diploma-amadeus.jpeg",
    alt: "Diplomă Amadeus Basic Functionalities Course, septembrie 2006",
    width: 2048,
    height: 1446,
  },
  {
    src: "/images/documente/certificat-worldspan.jpeg",
    alt: "Certificat Worldspan I Basic, octombrie 2005",
    width: 2048,
    height: 1445,
  },
]

function DocumentCard({ doc, priority = false }: { doc: DocumentImage; priority?: boolean }) {
  return (
    <a
      href={doc.src}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden rounded-md shadow-lg transition-transform duration-300 hover:scale-[1.02]"
    >
      <Image
        src={doc.src}
        alt={doc.alt}
        width={doc.width}
        height={doc.height}
        priority={priority}
        sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
        className="h-auto w-full"
      />
      <span className="sr-only">(deschide la dimensiune completă)</span>
    </a>
  )
}

export function IdentificationDocuments({ title }: { title: string }) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-20 pt-40 lg:px-8 lg:pt-48">
      <h1 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">{title}</h1>

      <div className="flex flex-col gap-2 text-pretty text-lg leading-relaxed lining-nums">
        <p>
          Societatea comercială GREEK STEPS SRL este o agenție de turism intermediară cu activitate exclusiv online,
          cod CAEN 7911.
        </p>
        <p>
          GREEK STEPS SRL; CUI: 55171636; J2026043697003; Licență de turism – în curs de obținere, Brevet de turism
          nr. 11713/ 04.12.2006; Punct de lucru – EXCLUSIV ONLINE
        </p>
        <p>
          Sediu social: Mun. București, Sector 3, Str. Baba Novac nr. 8A, bl. A, sc. A, et. 11-12, ap. 1103, camera 1.
        </p>
        <p>CONT LEI: RO66INGB0000999920226648</p>
        <p>
          Date de contact: e-mail:{" "}
          <a href="mailto:contact@greeksteps.ro" className="underline underline-offset-4">
            contact@greeksteps.ro
          </a>{" "}
          tel.:{" "}
          <a href="tel:+40773588701" className="underline underline-offset-4">
            +40 773588701
          </a>
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
        <div className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
          <DocumentCard doc={brevet} priority />
        </div>
        <div className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
          <DocumentCard doc={registrationCertificate} priority />
        </div>
      </div>

      <ul className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((doc) => (
          <li key={doc.src}>
            <DocumentCard doc={doc} />
          </li>
        ))}
      </ul>
    </div>
  )
}
