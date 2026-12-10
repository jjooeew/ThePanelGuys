import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";
import { ROUTES } from "./constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [ROUTES.HOME, ROUTES.PROJECTS, ROUTES.CONTACT];
  const projects = getProjects().filter((project) => project.image !== null);

  return [
    ...pages.map((path) => ({ url: new URL(path, SITE_URL).href })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.id}`,
    })),
  ];
}
