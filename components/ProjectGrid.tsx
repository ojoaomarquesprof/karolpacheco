import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/projects";

type ProjectGridProps = {
  projects: Project[];
  featuredFirst?: boolean;
};

export default function ProjectGrid({ projects, featuredFirst = false }: ProjectGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {projects.map((project, index) => (
        <div key={project.slug} className={featuredFirst && index === 0 ? "lg:col-span-3" : undefined}>
          <ProjectCard project={project} featured={featuredFirst && index === 0} index={index} />
        </div>
      ))}
    </div>
  );
}
