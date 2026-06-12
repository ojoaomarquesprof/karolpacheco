import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import AnimatedReveal from "@/components/AnimatedReveal";
import ContactCTA from "@/components/ContactCTA";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import { featuredProjects } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: site.name,
    description: site.description,
    url: "/",
    images: [
      {
        url: site.hero.image,
        width: 1200,
        height: 800,
        alt: "Ambiente de arquitetura e interiores assinado por Karol Pacheco"
      }
    ]
  }
};

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section id="sobre" className="bg-brand-cream py-20 lg:py-28">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:items-center">
          <AnimatedReveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-brand-dark shadow-soft">
                <Image
                  src={site.about.image}
                  alt="Imagem institucional de Karol Pacheco Arquitetura"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/52 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 left-6 right-6 rounded-[6px] border border-brand-gold/30 bg-brand-wine p-5 text-brand-cream shadow-gold sm:left-auto sm:w-72">
                <p className="font-serif text-3xl leading-none">Karol Pacheco</p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-brand-cream/62">Arquitetura e interiores</p>
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <SectionTitle eyebrow={site.about.eyebrow} title={site.about.title} text={site.about.text} />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {site.about.highlights.map((highlight) => (
                <div key={highlight} className="rounded-[6px] border border-brand-dark/10 bg-white/58 p-5">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-brand-gold" />
                  <p className="mt-4 text-sm font-semibold leading-6 text-brand-dark">{highlight}</p>
                </div>
              ))}
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <section id="projetos" className="bg-white py-20 lg:py-28">
        <div className="page-shell">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Projetos em destaque"
              title="Ambientes com presença, proporção e intenção."
              text="Uma seleção de projetos residenciais, comerciais e estudos que revelam a amplitude da atuação do estúdio."
            />
            <Link
              href="/projetos"
              className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-[6px] border border-brand-dark/15 px-5 text-sm font-semibold text-brand-wine transition-colors hover:border-brand-wine hover:bg-brand-wine hover:text-brand-cream"
            >
              Ver portfólio completo
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12">
            <ProjectGrid projects={featuredProjects} />
          </div>
        </div>
      </section>

      <section id="servicos" className="bg-grain-soft py-20 lg:py-28">
        <div className="page-shell">
          <SectionTitle
            eyebrow="Serviços"
            title="Soluções para projetar, regularizar e construir com mais segurança."
            text="Cada serviço foi pensado para oferecer clareza ao cliente, do primeiro briefing às decisões que impactam a obra."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-dark py-20 text-brand-cream lg:py-28">
        <div className="page-shell">
          <SectionTitle
            eyebrow="Processo"
            title="Um percurso claro para transformar intenção em projeto."
            text="Do primeiro encontro ao suporte técnico, cada etapa organiza decisões e reduz incertezas antes da execução."
            align="center"
            className="[&_h2]:text-brand-cream [&_p:last-child]:text-brand-cream/68"
          />
          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-brand-gold/25 lg:block" />
            <div className="grid gap-6 lg:grid-cols-4">
              {site.process.map((step, index) => (
                <AnimatedReveal key={step.title} delay={index * 0.06}>
                  <article className="relative h-full rounded-[6px] border border-brand-gold/20 bg-brand-cream/[0.03] p-6 backdrop-blur">
                    <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-dark font-serif text-3xl text-brand-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-8 font-serif text-3xl leading-tight text-brand-cream">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-brand-cream/64">{step.text}</p>
                  </article>
                </AnimatedReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />

      <section className="bg-white py-20 lg:py-28">
        <div className="page-shell">
          <SectionTitle
            eyebrow="Depoimentos"
            title="Confiança construída em cada detalhe."
            text="Relatos de clientes que encontraram clareza, cuidado e qualidade no desenvolvimento dos seus projetos."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {site.testimonials.map((testimonial, index) => (
              <AnimatedReveal key={testimonial.author} delay={index * 0.06}>
                <figure className="h-full rounded-[6px] border border-brand-dark/10 bg-brand-cream/70 p-7">
                  <blockquote className="font-serif text-2xl leading-tight text-brand-dark">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-8 text-sm font-semibold text-brand-wine">
                    {testimonial.author}
                  </figcaption>
                </figure>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="bg-brand-cream py-20 lg:py-28">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:items-start">
          <AnimatedReveal>
            <SectionTitle
              eyebrow="Contato"
              title="Vamos conversar sobre o seu próximo espaço."
              text="Conte em que etapa você está. A partir desse primeiro briefing, é possível entender escopo, prioridades e o melhor caminho para tirar o projeto do papel."
            />
            <div className="mt-10 grid gap-4">
              <Link
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[6px] border border-brand-dark/10 bg-white/64 p-5 transition-colors hover:border-brand-gold"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-wine text-brand-cream">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-dark">{site.ctas.whatsapp}</span>
                  <span className="text-sm text-brand-muted">Atendimento inicial pelo WhatsApp</span>
                </span>
              </Link>
              <Link
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 rounded-[6px] border border-brand-dark/10 bg-white/64 p-5 transition-colors hover:border-brand-gold"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/20 text-brand-wine">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-dark">{site.email}</span>
                  <span className="text-sm text-brand-muted">Envie seu briefing por e-mail</span>
                </span>
              </Link>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <ContactForm />
          </AnimatedReveal>
        </div>
      </section>
    </main>
  );
}
