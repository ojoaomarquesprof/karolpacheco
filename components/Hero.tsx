import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AnimatedReveal from "@/components/AnimatedReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[92svh] overflow-hidden bg-brand-dark pt-20 text-brand-cream">
      <Image
        src={site.hero.image}
        alt="Projeto arquitetônico com fachada contemporânea"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-brand-dark/30 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1f1411]/95 via-[#1f1411]/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-brand-cream via-brand-cream/80 to-transparent lg:h-56" />

      <div className="page-shell relative z-10 flex min-h-[calc(92svh-5rem)] flex-col justify-end pb-10 pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.58fr] lg:items-end">
          <AnimatedReveal>
            <p className="eyebrow drop-shadow-md">{site.hero.eyebrow}</p>
            <h1 className="mt-5 max-w-5xl font-serif text-[2.5rem] leading-[1.05] font-medium text-brand-cream drop-shadow-xl xs:text-5xl sm:text-7xl lg:text-8xl">
              {site.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-brand-cream/78 sm:text-lg">{site.hero.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projetos"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-brand-cream/30 px-5 text-sm font-semibold text-brand-cream transition-all duration-300 hover:scale-[1.02] hover:border-brand-gold hover:text-brand-gold active:scale-[0.98]"
              >
                {site.ctas.secondary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <WhatsAppButton label={site.ctas.primary} variant="light" />
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {site.hero.indicators.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-brand-gold/30 bg-brand-cream/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-cream/80 backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/60 hover:bg-brand-cream/[0.08]"
                >
                  {item}
                </span>
              ))}
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} className="hidden lg:block relative z-20">
            <div className="rounded-[8px] border border-brand-gold/30 bg-[#1f1411]/70 p-8 backdrop-blur-xl shadow-2xl">
              <p className="font-serif text-2xl leading-snug text-brand-cream">
                Estética autoral, condução próxima e decisões técnicas para obras mais seguras.
              </p>
              <div className="mt-8 grid gap-4">
                {site.stats.map((stat) => (
                  <div key={stat.value} className="border-t border-brand-gold/20 pt-4 transition-colors duration-300 hover:border-brand-gold/40">
                    <p className="font-serif text-4xl text-brand-gold drop-shadow-sm">{stat.value}</p>
                    <p className="mt-1 text-sm leading-relaxed text-brand-cream/80">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        </div>

        <Link href="#sobre" className="group mt-12 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-cream/62 transition-colors hover:text-brand-gold">
          Sobre Karol Pacheco
          <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
        </Link>
      </div>
    </section>
  );
}
