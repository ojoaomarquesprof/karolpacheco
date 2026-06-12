import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-brand-wine text-brand-cream border-t border-brand-gold/10">
      <div className="page-shell grid gap-12 py-16 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:py-20">
        <div>
          <Link href="/" className="inline-block transition-transform duration-300 hover:scale-[1.01]">
            <Image src={site.logo} alt={site.name} width={210} height={86} className="h-auto w-44 rounded-[2px]" />
          </Link>
          <p className="mt-6 max-w-md text-sm leading-7 text-brand-cream/68">{site.description}</p>
        </div>

        <div>
          <p className="eyebrow">Navegação</p>
          <div className="mt-5 grid gap-3">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit text-sm text-brand-cream/72 transition-colors duration-300 hover:text-brand-gold">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">Contato</p>
          <div className="mt-5 grid gap-3 text-sm text-brand-cream/72">
            <p className="text-brand-cream/60">{site.location}</p>
            <Link href={`mailto:${site.email}`} className="w-fit transition-colors duration-300 hover:text-brand-gold">
              {site.email}
            </Link>
            <Link
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 transition-colors duration-300 hover:text-brand-gold"
            >
              WhatsApp
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-gold/15 bg-black/20">
        <div className="page-shell flex flex-col gap-3 py-6 text-xs text-brand-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Karol Pacheco Arquitetura. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-5">
            {site.footerLinks.map((item) => (
              <Link key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-brand-gold">
                {item.label}
              </Link>
            ))}
            <span className="text-brand-cream/30">Desenvolvido por Sonus Prime</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
