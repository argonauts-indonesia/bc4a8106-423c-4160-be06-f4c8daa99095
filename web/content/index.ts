import { mockContentProvider } from "@/content/mock-provider";
import type { ContentProvider } from "@/content/provider";
import type { ProjectContent, ServiceContent } from "@/content/types";

const provider: ContentProvider = mockContentProvider;

export const getSiteContent = () => provider.getSite();
export const getHomeContent = () => provider.getHome();
export const getAboutContent = () => provider.getAbout();
export const getServicesContent = () => provider.getServices();
export const getWorksContent = () => provider.getWorks();
export const getProjects = () => provider.getProjects();
export const getContactContent = () => provider.getContact();

export const getProject = (slug: string) => provider.getProject(slug);

export async function getProjectsBySlugs(
  slugs: readonly string[],
): Promise<readonly ProjectContent[]> {
  const projects = await provider.getProjects();
  const bySlug = new Map(projects.map((project) => [project.slug, project]));

  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((project): project is ProjectContent => project !== undefined);
}

export async function getServicesByIds(
  ids: readonly string[],
): Promise<readonly ServiceContent[]> {
  const { services } = await provider.getServices();
  const byId = new Map(services.items.map((service) => [service.id, service]));

  return ids
    .map((id) => byId.get(id))
    .filter((service): service is ServiceContent => service !== undefined);
}
