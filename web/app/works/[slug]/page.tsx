import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CircleAlert,
  Clapperboard,
  FileText,
  Lightbulb,
  ListChecks,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaSection } from "@/components/sections/cta-section";
import { ProjectIndex } from "@/components/sections/project-index";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { StatGrid } from "@/components/sections/stat-grid";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProject, getProjects, getWorksContent } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

const projectFactIcons: Record<string, LucideIcon> = {
  client: Building2,
  year: CalendarDays,
  location: MapPin,
  scope: ListChecks,
};

const projectSectionIcons: Record<string, LucideIcon> = {
  challenge: CircleAlert,
  approach: Lightbulb,
  execution: Clapperboard,
};

function ProjectFactIcon({ id }: { id: string }) {
  const Icon = projectFactIcons[id] ?? FileText;

  return <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />;
}

function ProjectSectionIcon({ id }: { id: string }) {
  const Icon = projectSectionIcons[id] ?? FileText;

  return (
    <Icon
      aria-hidden="true"
      className="size-5 shrink-0 text-brand"
      strokeWidth={1.5}
    />
  );
}

export async function generateStaticParams() {
  const projects = await getProjects();

  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {};
  }

  return buildPageMetadata({ path: `/works/${project.slug}`, seo: project.seo });
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const [works, projects] = await Promise.all([
    getWorksContent(),
    getProjects(),
  ]);
  const relatedProjects = projects
    .filter((entry) => entry.slug !== project.slug)
    .slice(0, 2);
  const projectMedia = project.cover
    ? [project.cover, ...project.assets]
    : project.assets;

  const factSheet = [
    { id: "client", label: "Klien", value: project.client },
    { id: "year", label: "Tahun", value: project.year },
    { id: "location", label: "Lokasi", value: project.location },
    { id: "scope", label: "Lingkup", value: project.scope.join(", ") },
  ];

  return (
    <>
      <Section
        className="border-b border-border pt-12 pb-12 sm:pt-16 sm:pb-16"
        data-testid="project-hero"
        spacing="none"
      >
        <Link
          className="inline-flex rounded-sm font-mono text-xs tracking-[0.18em] text-muted uppercase transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          data-testid="project-back-link"
          href="/works"
        >
          <ArrowLeft
            aria-hidden="true"
            className="mr-2 size-4"
            strokeWidth={1.5}
          />
          Kembali ke karya
        </Link>
        <SectionHeading
          className="mt-8"
          description={project.summary}
          eyebrow={project.category}
          headingAs="h1"
          title={project.title}
        />
        <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {factSheet.map((fact) => (
            <div data-testid={`project-fact-${fact.id}`} key={fact.id}>
              <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
                <ProjectFactIcon id={fact.id} />
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section data-testid="project-documentation" spacing="compact">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-end">
          <SectionHeading
            eyebrow="Dokumentasi"
            title="Ruang, ritme, dan detail pelaksanaan."
          />
          <p className="max-w-xl text-sm leading-6 text-muted lg:justify-self-end">
            Visual referensi untuk prototipe tampilan. Dokumentasi final akan
            mengikuti arsip proyek yang telah disetujui.
          </p>
        </div>
        <ProjectGallery
          assets={projectMedia}
          testId="project-documentation-gallery"
        />
      </Section>

      <Section data-testid="project-narrative" spacing="compact">
        <div className="space-y-16">
          {project.sections.map((section) => (
            <div
              className="reveal grid gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-16"
              data-testid={`project-section-${section.id}`}
              key={section.id}
            >
              <h2 className="flex items-start gap-3 font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                <ProjectSectionIcon id={section.id} />
                {section.title}
              </h2>
              <div className="space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section data-testid="project-impact" tone="subtle">
        <SectionHeading eyebrow="Hasil" title="Angka yang tercatat." />
        <StatGrid
          className="mt-12 lg:grid-cols-3"
          items={project.impact}
          testId="project-impact-stats"
        />
      </Section>

      {relatedProjects.length > 0 ? (
        <Section data-testid="project-related">
          <SectionHeading eyebrow="Proyek Lain" title="Lanjutkan menelusuri." />
          <div className="mt-12">
            <ProjectIndex
              projects={relatedProjects}
              testId="project-related-index"
            />
          </div>
        </Section>
      ) : null}

      <CtaSection
        description={works.cta.description}
        primaryAction={works.cta.primaryAction}
        secondaryAction={works.cta.secondaryAction}
        testId="project-cta"
        title={works.cta.title}
      />
    </>
  );
}
