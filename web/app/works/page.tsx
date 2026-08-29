import type { Metadata } from "next";

import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectIndex } from "@/components/sections/project-index";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProjects, getWorksContent } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const works = await getWorksContent();

  return buildPageMetadata({ path: "/works", seo: works.seo });
}

export default async function WorksPage() {
  const [works, projects] = await Promise.all([
    getWorksContent(),
    getProjects(),
  ]);

  return (
    <>
      <HeroSection
        description={works.hero.description}
        eyebrow={works.hero.eyebrow}
        primaryAction={works.hero.primaryAction}
        testId="works-hero"
        title={works.hero.title}
      />

      <Section data-testid="works-index">
        <div className="reveal">
          <SectionHeading
            description={works.index.description}
            eyebrow={works.index.eyebrow}
            title={works.index.title}
          />
          <div className="mt-12">
            <ProjectIndex projects={projects} testId="works-project-index" />
          </div>
        </div>
      </Section>

      <CtaSection
        description={works.cta.description}
        primaryAction={works.cta.primaryAction}
        secondaryAction={works.cta.secondaryAction}
        testId="works-cta"
        title={works.cta.title}
      />
    </>
  );
}
