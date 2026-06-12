"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const filters = ["Todos", "Residencial", "Comercial", "Interiores", "Fachadas", "Estudo/Conceito"] as const;

type Filter = (typeof filters)[number];

type ProjectArchiveProps = {
  projects: Project[];
};

export default function ProjectArchive({ projects }: ProjectArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("Todos");
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter, projects]
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {filters.map((filter) => {
          const isActive = filter === activeFilter;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors",
                isActive
                  ? "border-brand-wine bg-brand-wine text-brand-cream"
                  : "border-brand-dark/12 bg-white/70 text-brand-muted hover:border-brand-gold hover:text-brand-wine"
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <motion.div layout={!shouldReduceMotion} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout={!shouldReduceMotion}
              key={project.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 22 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.03, 0.15)
              }}
            >
              <Link
                href={`/projetos/${project.slug}`}
                className="group relative block overflow-hidden rounded-[6px] bg-brand-dark shadow-soft"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f1411]/95 via-[#1f1411]/60 to-transparent" />
                  <div className="absolute inset-0 bg-[#1f1411]/85 opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 motion-reduce:transition-none" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-brand-cream sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {project.category}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-4xl">{project.title}</h2>
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none">
                    <div className="overflow-hidden">
                      <p className="mt-4 text-sm leading-7 text-brand-cream/76">{project.shortDescription}</p>
                      <span className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-brand-cream px-4 text-sm font-semibold text-brand-wine transition-colors group-hover:bg-brand-gold group-hover:text-brand-dark group-focus-visible:bg-brand-gold group-focus-visible:text-brand-dark">
                        Ver projeto
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function matchesFilter(project: Project, filter: Filter) {
  if (filter === "Todos") {
    return true;
  }

  const content = normalize(`${project.title} ${project.category} ${project.tags.join(" ")}`);

  if (filter === "Residencial") {
    return /residencial|infantil|suite|quarto|apartamento/.test(content);
  }

  if (filter === "Comercial") {
    return /comercial|corporativo|loja|farmacia|empreendimento|escritorio/.test(content);
  }

  if (filter === "Interiores") {
    return /interiores|interior|suite|quarto|apartamento|escritorio/.test(content);
  }

  if (filter === "Fachadas") {
    return /fachada|vitrine|platibanda/.test(content);
  }

  return /estudo|conceito|anteprojeto|revitalizacao|parametria|arquitetura publica/.test(content);
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}
