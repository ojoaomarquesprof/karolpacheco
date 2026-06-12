import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnimatedReveal from "@/components/AnimatedReveal";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  index?: number;
};

export default function ProjectCard({ project, featured = false, index = 0 }: ProjectCardProps) {
  return (
    <AnimatedReveal delay={Math.min(index * 0.05, 0.25)}>
      <Link
        href={`/projetos/${project.slug}`}
        className={cn(
          "group block overflow-hidden rounded-[6px] border border-brand-dark/10 bg-white/56 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-white/80 hover:shadow-gold/10",
          "motion-reduce:transform-none motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          featured && "lg:grid lg:grid-cols-[1.1fr_0.9fr]"
        )}
      >
        <div className={cn("relative aspect-[4/5] overflow-hidden", featured && "lg:aspect-auto lg:min-h-[520px]")}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover transition duration-[1000ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/52 via-transparent to-transparent opacity-80" />
        </div>

        <div className="flex min-h-64 flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">{project.category}</p>
            <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-brand-dark sm:text-4xl transition-colors duration-300 group-hover:text-brand-wine">
              {project.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-brand-muted">{project.shortDescription}</p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-brand-dark/10 pt-5">
            <span className="text-sm text-brand-muted">{project.location ?? project.category}</span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/60 text-brand-wine transition-all duration-300 group-hover:bg-brand-wine group-hover:text-brand-cream group-hover:border-brand-wine">
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </AnimatedReveal>
  );
}
