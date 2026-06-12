import type { Metadata } from "next";
import ContactCTA from "@/components/ContactCTA";
import ProjectArchive from "@/components/ProjectArchive";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Conheça trabalhos desenvolvidos para residências, comércios e espaços personalizados.",
  alternates: {
    canonical: "/projetos"
  },
  openGraph: {
    title: "Projetos | Karol Pacheco Arquitetura",
    description: "Portfólio de projetos residenciais, comerciais, interiores, fachadas e estudos de conceito.",
    url: "/projetos",
    images: [
      {
        url: projects[0]?.image ?? site.hero.image,
        width: 1200,
        height: 800,
        alt: "Projeto em destaque do portfólio Karol Pacheco Arquitetura"
      }
    ]
  }
};

export default function ProjectsPage() {
  return (
    <main className="bg-brand-cream">
      <section className="relative isolate overflow-hidden bg-brand-dark pt-36 text-brand-cream lg:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(183,139,72,0.18),transparent_34%),linear-gradient(135deg,rgba(75,17,19,0.94),rgba(31,20,17,0.98))]" />
        <div className="page-shell relative z-10 pb-20 lg:pb-28">
          <p className="eyebrow">Portfólio</p>
          <h1 className="mt-5 max-w-5xl font-serif text-5xl font-medium leading-[0.94] sm:text-7xl lg:text-8xl">
            Projetos que unem estética, função e identidade.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-brand-cream/72 sm:text-lg">
            Conheça alguns trabalhos desenvolvidos para residências, comércios e espaços personalizados.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="page-shell">
          <ProjectArchive projects={projects} />
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
