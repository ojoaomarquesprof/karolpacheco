import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, CircleHelp, Hammer, Landmark, WalletCards } from "lucide-react";
import AnimatedReveal from "@/components/AnimatedReveal";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Soluções para construir, reformar, regularizar ou transformar ambientes com segurança, estética e suporte técnico.",
  alternates: {
    canonical: "/servicos"
  },
  openGraph: {
    title: "Serviços | Karol Pacheco Arquitetura",
    description:
      "Projetos arquitetônicos, interiores, fachadas comerciais, regularização de imóveis, consultoria de obra e suporte técnico.",
    url: "/servicos",
    images: [
      {
        url: site.hero.secondaryImage,
        width: 1200,
        height: 800,
        alt: "Arquitetura e interiores com suporte técnico para execução"
      }
    ]
  }
};

const pains = [
  {
    title: "Não sabe por onde começar?",
    icon: CircleHelp,
    solution:
      "Karol organiza prioridades, entende o momento do cliente e transforma ideias soltas em um caminho claro de projeto."
  },
  {
    title: "Tem medo de o projeto não corresponder às expectativas?",
    icon: CheckCircle2,
    solution:
      "Antes do avanço técnico, são apresentadas propostas e ajustes para que o cliente visualize a intenção estética, funcional e espacial."
  },
  {
    title: "Possui dúvidas com prefeitura e regularização?",
    icon: Landmark,
    solution:
      "Cada lote e município tem exigências próprias. O trabalho considera essas regras para orientar aprovações, adequações e regularizações."
  },
  {
    title: "Não conhece mão de obra especializada?",
    icon: Hammer,
    solution:
      "O suporte ajuda a indicar caminhos técnicos, fornecedores e profissionais adequados para execução e projetos complementares."
  },
  {
    title: "Quer prever custos antes de iniciar?",
    icon: WalletCards,
    solution:
      "Um projeto bem definido permite estimar investimentos, evitar desperdícios e ajustar escolhas antes que elas virem retrabalho em obra."
  }
];

const solutions = [
  {
    title: "Briefing Inteligente",
    description: "Alinhamento aprofundado no primeiro encontro para compreender seu orçamento, desejos, rotina e necessidades funcionais do espaço."
  },
  {
    title: "Estudo de Viabilidade",
    description: "Análise técnica do terreno ou imóvel existente antes do início do desenho para evitar retrabalhos estruturais e legais."
  },
  {
    title: "Compatibilização Total",
    description: "Projetos arquitetônicos detalhados integrados com a engenharia civil e projetos complementares, prevenindo surpresas na obra."
  },
  {
    title: "Curadoria de Materiais",
    description: "Escolha criteriosa de acabamentos, iluminação e texturas que equilibram estética sofisticada e durabilidade a longo prazo."
  },
  {
    title: "Suporte na Execução",
    description: "Acompanhamento consultivo próximo e suporte na contratação de profissionais e indicação de fornecedores homologados."
  }
];

const process = [
  {
    title: "Diagnóstico",
    text: "Leitura das necessidades, objetivos, imóvel, orçamento estimado e expectativas para definir um escopo coerente."
  },
  {
    title: "Conceito",
    text: "Criação da linguagem estética e funcional, com estudos que ajudam o cliente a visualizar possibilidades."
  },
  {
    title: "Desenvolvimento",
    text: "Detalhamento das decisões aprovadas, organização técnica e compatibilização das informações essenciais."
  },
  {
    title: "Entrega",
    text: "Apresentação do projeto com clareza para orientar aprovações, orçamento, compras e execução."
  },
  {
    title: "Suporte",
    text: "Apoio consultivo para dúvidas de obra, mão de obra, documentação e ajustes necessários ao longo do processo."
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-brand-cream">
      <section className="relative isolate overflow-hidden bg-brand-dark pt-36 text-brand-cream lg:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(183,139,72,0.16),transparent_30%),linear-gradient(135deg,rgba(75,17,19,0.94),rgba(31,20,17,0.98))]" />
        <div className="page-shell relative z-10 pb-20 lg:pb-28">
          <p className="eyebrow">Serviços</p>
          <h1 className="mt-5 max-w-5xl font-serif text-5xl font-medium leading-[0.94] sm:text-7xl lg:text-8xl">
            Do conceito à execução, um projeto pensado para cada detalhe.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-brand-cream/72 sm:text-lg">
            Soluções para quem deseja construir, reformar, regularizar ou transformar ambientes com segurança e personalidade.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="page-shell">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:items-start">
            <SectionTitle
              eyebrow="Antes de construir"
              title="As maiores inseguranças aparecem quando as decisões ainda não foram projetadas."
              text="O projeto arquitetônico antecipa escolhas, organiza expectativas e reduz o risco de erros, improvisos e desperdícios durante a obra."
            />
            <div className="grid gap-4">
              {pains.map((pain, index) => {
                const Icon = pain.icon;

                return (
                  <AnimatedReveal key={pain.title} delay={index * 0.04}>
                    <article className="flex gap-4 rounded-[6px] border border-brand-dark/10 bg-white/62 p-5">
                      <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-wine text-brand-cream">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div>
                        <h2 className="font-serif text-2xl leading-tight text-brand-dark">{pain.title}</h2>
                        <p className="mt-2 text-sm leading-7 text-brand-muted">{pain.solution}</p>
                      </div>
                    </article>
                  </AnimatedReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="page-shell">
          <SectionTitle
            eyebrow="Soluções"
            title="Como Karol ajuda a transformar incerteza em direção."
            text="Cada etapa é conduzida para que o cliente compreenda o que será feito, por que será feito e como essa decisão impacta estética, função e execução."
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {solutions.map((solution, index) => (
              <AnimatedReveal key={solution.title} delay={index * 0.05}>
                <article className="h-full rounded-[6px] border border-brand-dark/10 bg-brand-cream/72 p-6 transition-all duration-300 hover:border-brand-gold/40 hover:bg-brand-cream/90 hover:shadow-soft">
                  <span className="font-serif text-4xl text-brand-gold">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 font-serif text-2xl leading-tight text-brand-dark">{solution.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-brand-muted">{solution.description}</p>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grain-soft py-20 lg:py-28">
        <div className="page-shell">
          <SectionTitle
            eyebrow="Serviços principais"
            title="Um escopo completo para projetar com clareza e executar com mais segurança."
            text="Da arquitetura ao suporte técnico, os serviços ajudam a alinhar intenção, viabilidade e obra."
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
            title="Um método consultivo para decisões mais seguras."
            text="A condução do projeto cria uma sequência lógica entre desejo, conceito, técnica e execução."
            align="center"
            className="[&_h2]:text-brand-cream [&_p:last-child]:text-brand-cream/68"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {process.map((step, index) => (
              <AnimatedReveal key={step.title} delay={index * 0.05}>
                <article className="h-full rounded-[6px] border border-brand-gold/20 bg-brand-cream/[0.03] p-6">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/40 text-sm font-semibold text-brand-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-7 font-serif text-3xl leading-tight text-brand-cream">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-brand-cream/64">{step.text}</p>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-cream py-20 lg:py-28">
        <div className="page-shell">
          <div className="grid gap-12 rounded-[6px] border border-brand-dark/10 bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-[1fr_0.68fr] lg:items-center">
            <div>
              <p className="eyebrow">Primeiro passo</p>
              <h2 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[0.98] text-brand-dark sm:text-6xl">
                Vamos entender o seu projeto?
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-muted">
                Uma reunião inicial ajuda a organizar objetivos, escopo, momento da obra e o melhor caminho para construir, reformar ou regularizar com mais tranquilidade.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] bg-brand-wine px-5 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-dark"
              >
                {site.ctas.primary}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <WhatsAppButton label={site.ctas.whatsapp} variant="outline" className="border-brand-wine/40 text-brand-wine hover:bg-brand-wine hover:text-brand-cream" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
