import type { Metadata } from "next";

import { CtaSection } from "@/components/sections/cta-section";
import { DetailList } from "@/components/sections/detail-list";
import { HeroSection } from "@/components/sections/hero-section";
import { StatGrid } from "@/components/sections/stat-grid";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAboutContent } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutContent();

  return buildPageMetadata({ path: "/about", seo: about.seo });
}

export default async function AboutPage() {
  const about = await getAboutContent();

  return (
    <>
      <HeroSection
        description={about.hero.description}
        eyebrow={about.hero.eyebrow}
        primaryAction={about.hero.primaryAction}
        secondaryAction={about.hero.secondaryAction}
        testId="about-hero"
        title={about.hero.title}
      />

      <Section data-testid="about-story">
        <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <SectionHeading
            eyebrow={about.story.eyebrow}
            title={about.story.title}
          />
          <div className="space-y-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {about.story.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section data-testid="about-stats" tone="subtle">
        <StatGrid
          className="reveal"
          items={about.stats}
          testId="about-stats-grid"
        />
      </Section>

      <Section data-testid="about-values">
        <div className="reveal">
          <SectionHeading
            description={about.values.description}
            eyebrow={about.values.eyebrow}
            title={about.values.title}
          />
          <DetailList
            className="mt-12"
            columns="two"
            items={about.values.items}
            testId="about-values-list"
          />
        </div>
      </Section>

      <Section data-testid="about-capabilities" tone="subtle">
        <div className="reveal">
          <SectionHeading
            description={about.capabilities.description}
            eyebrow={about.capabilities.eyebrow}
            title={about.capabilities.title}
          />
          <DetailList
            className="mt-12"
            columns="two"
            items={about.capabilities.items}
            testId="about-capabilities-list"
          />
        </div>
      </Section>

      <CtaSection
        description={about.cta.description}
        primaryAction={about.cta.primaryAction}
        secondaryAction={about.cta.secondaryAction}
        testId="about-cta"
        title={about.cta.title}
      />
    </>
  );
}
