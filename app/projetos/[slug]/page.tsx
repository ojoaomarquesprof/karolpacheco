import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import AnimatedReveal from "@/components/AnimatedReveal";
import SectionTitle from "@/components/SectionTitle";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProjectGallery from "@/components/ProjectGallery";
import { getProjectBySlug, projects, type Project } from "@/data/projects";
import { site } from "@/data/site";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projeto não encontrado"
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projetos/${project.slug}`
    },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      url: `/projetos/${project.slug}`,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 800,
          alt: project.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: [project.image]
    }
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const gallery = project.gallery.length > 0 ? Array.from(new Set(project.gallery)) : [project.image];
  const relatedProjects = getRelatedProjects(project);

  return (
    <main className="bg-brand-cream">
      <section className="relative isolate min-h-[86svh] overflow-hidden bg-[#1f1411] pt-20 text-brand-cream">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3D0C0D]/95 via-[#1f1411]/88 to-[#1f1411]/50" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#1f1411] to-transparent" />

        <div className="page-shell relative z-10 flex min-h-[calc(86svh-5rem)] flex-col justify-end py-14">
          <Link
            href="/projetos"
            className="mb-10 inline-flex w-fit items-center gap-2 text-sm text-brand-cream/70 transition-colors hover:text-brand-gold"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Voltar aos projetos
          </Link>
          <AnimatedReveal>
            <p className="eyebrow">{project.category}</p>
            <h1 className="mt-4 max-w-5xl font-serif text-5xl font-medium leading-[0.94] sm:text-7xl lg:text-8xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-brand-cream/76 sm:text-lg">
              {project.shortDescription}
            </p>
          </AnimatedReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.72fr_1fr]">
          <AnimatedReveal>
            <aside className="sticky top-28 grid gap-6 border-y border-brand-dark/10 py-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">Categoria</p>
                <p className="mt-2 text-brand-dark">{project.category}</p>
              </div>
              {project.location && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">Local</p>
                  <p className="mt-2 text-brand-dark">{project.location}</p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">Ano</p>
                  <p className="mt-2 text-brand-dark">{project.year}</p>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">Tags</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-brand-dark/12 bg-white/56 px-3 py-1 text-sm text-brand-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <p className="font-serif text-4xl leading-tight text-brand-wine sm:text-5xl">
              Um projeto pensado para alinhar estética, uso e identidade.
            </p>
            <p className="mt-8 max-w-3xl text-base leading-8 text-brand-muted sm:text-lg">{project.fullDescription}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label="Solicitar orçamento" />
              <Link
                href="/projetos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-brand-dark/15 px-5 text-sm font-semibold text-brand-wine transition-colors hover:border-brand-wine hover:bg-brand-wine hover:text-brand-cream"
              >
                Ver outros projetos
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="page-shell">
          <SectionTitle
            eyebrow="Galeria"
            title="Imagens que revelam a atmosfera e as decisões do projeto."
            text="A estrutura já está preparada para receber novas imagens, detalhes e registros complementares de cada trabalho."
          />
          <ProjectGallery images={gallery} projectTitle={project.title} />
        </div>
      </section>

      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="page-shell">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="Relacionados"
              title="Outros projetos para conhecer."
              text="Uma seleção de trabalhos próximos em linguagem, escala ou intenção."
            />
            <Link
              href="/projetos"
              className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-[6px] border border-brand-dark/15 px-5 text-sm font-semibold text-brand-wine transition-colors hover:border-brand-wine hover:bg-brand-wine hover:text-brand-cream"
            >
              Ver portfólio
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {relatedProjects.map((relatedProject, index) => (
              <AnimatedReveal key={relatedProject.slug} delay={index * 0.06}>
                <Link
                  href={`/projetos/${relatedProject.slug}`}
                  className="group block overflow-hidden rounded-[6px] bg-brand-dark shadow-soft"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={relatedProject.image}
                      alt={relatedProject.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/50 to-transparent" />
                  </div>
                  <div className="p-6 text-brand-cream">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                      {relatedProject.category}
                    </p>
                    <h2 className="mt-3 font-serif text-3xl leading-tight">{relatedProject.title}</h2>
                  </div>
                </Link>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-wine py-16 text-brand-cream lg:py-24">
        <div className="page-shell grid gap-8 md:grid-cols-[1fr_0.72fr] md:items-center">
          <div>
            <p className="eyebrow">Orçamento e reunião</p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[0.98] sm:text-6xl">
              Quer transformar uma ideia em um projeto com clareza?
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-brand-cream/72">
              A primeira conversa ajuda a entender escopo, prioridades e o melhor caminho para desenvolver seu projeto.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label={site.ctas.primary} variant="light" />
              <Link
                href="/#contato"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-brand-gold/60 px-5 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-cream hover:text-brand-wine"
              >
                Enviar briefing
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function getRelatedProjects(project: Project) {
  const projectCategory = project.category;
  const sameCategory = projects.filter((candidate) => candidate.slug !== project.slug && candidate.category === projectCategory);
  const fallback = projects.filter((candidate) => candidate.slug !== project.slug && candidate.category !== projectCategory);

  return [...sameCategory, ...fallback].slice(0, 3);
}
