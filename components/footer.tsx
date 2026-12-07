import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Mail, Phone } from "lucide-react"
import { externalFooterLinks, footerPages } from "@/lib/footer-pages"
import { CookieSettingsButton } from "@/components/cookie-settings-button"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/greeksteps09/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590037364511" },
  { icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/40726803296" },
]

const linkClass = "text-sm text-background/80 transition-colors hover:text-background"

export function Footer() {
  return (
    <footer lang="ro" className="bg-foreground py-14 font-sans text-background md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-6 lg:max-w-2xl">
            <nav aria-label="Informații legale">
              <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {footerPages.map((page) => (
                  <li key={page.slug} className="flex items-center gap-3">
                    {page.href ? (
                      <a href={page.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {page.title}
                      </a>
                    ) : (
                      <Link href={`/info/${page.slug}`} className={linkClass}>
                        {page.title}
                      </Link>
                    )}
                    <span aria-hidden="true" className="text-background/40">
                      |
                    </span>
                  </li>
                ))}
                {externalFooterLinks.map((link, index) => (
                  <li key={link.href} className="flex items-center gap-3">
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.title}
                    </a>
                    <span aria-hidden="true" className="text-background/40">
                      |
                    </span>
                  </li>
                ))}
                <li>
                  <CookieSettingsButton className={linkClass} />
                </li>
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-4 lg:items-end lg:text-right">
            <div className="flex flex-col gap-1">
              <p className="font-serif text-2xl font-semibold tracking-wide">Greek Steps</p>
              <p className="text-pretty text-base leading-relaxed text-background/80">
                Agenție de turism intermediară în curs de licențiere – Exclusiv Online
              </p>
            </div>
            <Image
              src="/images/greek-steps-logo.jpg"
              alt="Greek Steps – Pentru cei cu suflet Elen. Travel – Language"
              width={1440}
              height={486}
              sizes="288px"
              className="h-auto w-full max-w-72 rounded-md"
            />
            <div className="flex items-center gap-3 text-base text-background/80">
              <a href="tel:+40726803296" className="flex items-center gap-2 transition-colors hover:text-background">
                <Phone className="size-4" aria-hidden="true" />
                0726803296
              </a>
              <span aria-hidden="true" className="text-background/40">
                |
              </span>
              <a
                href="https://wa.me/40726803296"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-background"
              >
                WhatsApp
              </a>
            </div>
            <a
              href="mailto:contact@greeksteps.ro"
              className="flex items-center gap-2 text-base text-background/80 transition-colors hover:text-background"
            >
              <Mail className="size-4" aria-hidden="true" />
              contact@greeksteps.ro
            </a>
            <div className="flex flex-col gap-1 text-base leading-relaxed text-background/80">
              <p className="font-semibold text-background">Program</p>
              <p>Luni – Vineri: 09:00 – 18:00</p>
              <p>Sâmbătă – Duminică: Închis</p>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-background/70 transition-colors hover:text-background"
                >
                  <social.icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-background/20 pt-8 text-center text-base leading-relaxed text-background/70 lining-nums">
          <p className="text-pretty">
            GREEKSTEPS.RO este un website aflat în proprietatea agenției de turism GREEK STEPS – agenție de turism
            intermediară cu activitate exclusiv online
          </p>

          <p className="text-pretty">
            GREEK STEPS SRL; CUI: 55171636; J2026043697003; Licență de turism – în curs de eliberare, Brevet de turism
            nr. 11713/ 04.12.2006; Punct de lucru – EXCLUSIV ONLINE
          </p>
          <p className="text-pretty">
            Sediu social: Mun. București, Sector 3, Str. Baba Novac nr. 8A, bl. A, sc. A, et. 11-12, ap. 1103, camera 1
          </p>
          <p>&copy; 2026 Greek Steps. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
