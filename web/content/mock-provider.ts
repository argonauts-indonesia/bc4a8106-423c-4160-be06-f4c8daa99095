import aboutData from "@/content/data/about.json";
import contactData from "@/content/data/contact.json";
import homeData from "@/content/data/home.json";
import projectsData from "@/content/data/projects.json";
import servicesData from "@/content/data/services.json";
import siteData from "@/content/data/site.json";
import worksData from "@/content/data/works.json";
import type { ContentProvider } from "@/content/provider";
import type {
  AboutContent,
  ContactPageContent,
  HomeContent,
  ProjectContent,
  ServicesContent,
  SiteContent,
  WorksContent,
} from "@/content/types";

const site: SiteContent = siteData;
const home: HomeContent = homeData;
const about: AboutContent = aboutData;
const services: ServicesContent = servicesData;
const works: WorksContent = worksData;
const contact: ContactPageContent = contactData;
const projects: readonly ProjectContent[] = projectsData.projects;

export const mockContentProvider: ContentProvider = {
  getSite: async () => site,
  getHome: async () => home,
  getAbout: async () => about,
  getServices: async () => services,
  getWorks: async () => works,
  getProjects: async () => projects,
  getProject: async (slug) =>
    projects.find((project) => project.slug === slug) ?? null,
  getContact: async () => contact,
};
