import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/data/site";

export default function ContactCTA() {
  return (
    <section className="bg-brand-wine text-brand-cream">
      <div className="page-shell grid gap-10 py-16 md:grid-cols-[1fr_0.75fr] md:items-end lg:py-24">
        <div>
          <p className="eyebrow">Primeira conversa</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[0.98] sm:text-6xl">
            O primeiro passo para construir com segurança é projetar com clareza.
          </h2>
        </div>
        <div>
          <p className="text-base leading-8 text-brand-cream/72">
            Uma conversa inicial ajuda a entender escopo, prioridades, momento da obra e o melhor caminho para transformar intenção em projeto.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton label={site.ctas.whatsapp} variant="light" />
            <Link
              href="/contato"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-brand-gold/60 px-5 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-cream hover:text-brand-wine"
            >
              Formulário
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
