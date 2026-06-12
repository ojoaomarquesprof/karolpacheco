import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Agende uma reunião com Karol Pacheco Arquitetura para conversar sobre seu projeto.",
  alternates: {
    canonical: "/contato"
  },
  openGraph: {
    title: "Contato | Karol Pacheco Arquitetura",
    description: "Converse sobre projeto arquitetônico, interiores, regularização ou consultoria de obra.",
    url: "/contato",
    images: [
      {
        url: site.about.image,
        width: 1200,
        height: 800,
        alt: "Contato com Karol Pacheco Arquitetura"
      }
    ]
  }
};

export default function ContactPage() {
  return (
    <main className="bg-brand-cream pt-20">
      <section className="py-20 lg:py-28">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.86fr_1fr]">
          <div>
            <SectionTitle
              eyebrow="Contato"
              title="Vamos entender o seu projeto com calma."
              text="Conte o momento em que você está: ideia inicial, terreno, imóvel, reforma, regularização ou obra. A partir disso, o estúdio indica o caminho mais adequado."
            />
            <div className="mt-10 grid gap-4">
              <Link
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[6px] border border-brand-dark/10 bg-white/62 p-5 transition-colors hover:border-brand-gold"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-wine text-brand-cream">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-dark">WhatsApp</span>
                  <span className="text-sm text-brand-muted">{site.ctas.primary}</span>
                </span>
              </Link>
              <Link
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 rounded-[6px] border border-brand-dark/10 bg-white/62 p-5 transition-colors hover:border-brand-gold"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/20 text-brand-wine">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-dark">{site.email}</span>
                  <span className="text-sm text-brand-muted">Envie uma mensagem direta</span>
                </span>
              </Link>
              <div className="flex items-center gap-4 rounded-[6px] border border-brand-dark/10 bg-white/62 p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/20 text-brand-wine">
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-dark">{site.location}</span>
                  <span className="text-sm text-brand-muted">Atendimento sob consulta</span>
                </span>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
