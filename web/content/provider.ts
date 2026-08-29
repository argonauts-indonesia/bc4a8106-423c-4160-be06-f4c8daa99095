import type {
  AboutContent,
  ContactPageContent,
  HomeContent,
  ProjectContent,
  ServicesContent,
  SiteContent,
  WorksContent,
} from "@/content/types";

/**
 * Every content read used by the application goes through this contract.
 * Replacing the mock implementation with a Strapi-backed one must not require
 * changes in pages or presentation components.
 */
export interface ContentProvider {
  getSite(): Promise<SiteContent>;
  getHome(): Promise<HomeContent>;
  getAbout(): Promise<AboutContent>;
  getServices(): Promise<ServicesContent>;
  getWorks(): Promise<WorksContent>;
  getProjects(): Promise<readonly ProjectContent[]>;
  getProject(slug: string): Promise<ProjectContent | null>;
  getContact(): Promise<ContactPageContent>;
}
