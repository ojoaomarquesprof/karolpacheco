import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "", changeFrequency: "monthly", priority: 1 },
    { path: "/projetos", changeFrequency: "monthly", priority: 0.9 },
    { path: "/servicos", changeFrequency: "yearly", priority: 0.8 },
    { path: "/contato", changeFrequency: "yearly", priority: 0.8 }
  ] satisfies Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }>;

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority
    })),
    ...projects.map((project) => ({
      url: `${site.url}/projetos/${project.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7
    }))
  ];
}
