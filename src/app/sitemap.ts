import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { SERVICE_CATEGORIES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticRoutes = ["", "/services", "/packages", "/work", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const serviceRoutes = SERVICE_CATEGORIES.map((cat) => ({
    url: `${base}/services/${cat.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const workRoutes = PORTFOLIO_PROJECTS.map((project) => ({
    url: `${base}/work/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes];
}
