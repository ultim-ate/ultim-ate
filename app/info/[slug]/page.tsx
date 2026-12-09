import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { IdentificationDocuments } from "@/components/identification-documents"
import { ComingSoon, LightSeaPage } from "@/components/light-sea-page"
import { LegalDocument } from "@/components/legal-document"
import { TermsContent } from "@/components/terms-content"
import { cookiePolicyHtml, privacyPolicyHtml } from "@/lib/legal-documents"
import { travelerContractHtml } from "@/lib/contract-document"
import { footerPages, getFooterPage } from "@/lib/footer-pages"

export function generateStaticParams() {
  return footerPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getFooterPage((await params).slug)
  return { title: page ? `${page.title} | Greek Steps` : "Greek Steps" }
}

export default async function FooterInfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getFooterPage((await params).slug)
  if (!page) notFound()

  return (
    <LightSeaPage>
      {page.slug === "documente-de-identificare" ? (
        <IdentificationDocuments title={page.title} />
      ) : page.slug === "termeni-si-conditii" ? (
        <TermsContent />
      ) : page.slug === "politica-de-cookies" ? (
        <LegalDocument title={page.title} html={cookiePolicyHtml} />
      ) : page.slug === "politica-de-confidentialitate" ? (
        <LegalDocument title={page.title} html={privacyPolicyHtml} />
      ) : page.slug === "contract-cu-turistul" ? (
        <LegalDocument title={page.title} html={travelerContractHtml} />
      ) : page.slug === "modalitati-de-plata" ? (
        <div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 pb-20 pt-40 lg:px-8 lg:pt-48">
          <h1 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">{page.title}</h1>
          <p className="text-pretty text-lg leading-relaxed md:text-xl">
            <strong className="font-semibold">Transfer bancar</strong> – plata serviciilor turistice se efectuează prin
            transfer bancar, conform condițiilor comunicate în oferta de rezervare. Datele bancare și termenul de plată
            vor fi transmise clientului înainte de efectuarea plății.
          </p>
        </div>
      ) : (
        <ComingSoon title={page.title} />
      )}
    </LightSeaPage>
  )
}
