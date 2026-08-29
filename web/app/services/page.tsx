import type { Metadata } from "next";

import { CtaSection } from "@/components/sections/cta-section";
import { DetailList } from "@/components/sections/detail-list";
import { HeroSection } from "@/components/sections/hero-section";
import { ServiceList } from "@/components/sections/service-list";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getServicesContent } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServicesContent();

  return buildPageMetadata({ path: "/services", seo: services.seo });
}

export default async function ServicesPage() {
  const services = await getServicesContent();

  return (
    <>
      <HeroSection
        description={services.hero.description}
        eyebrow={services.hero.eyebrow}
        primaryAction={services.hero.primaryAction}
        secondaryAction={services.hero.secondaryAction}
        testId="services-hero"
        title={services.hero.title}
      />

      <Section data-testid="services-list">
        <div className="reveal">
          <SectionHeading
            description={services.services.description}
            eyebrow={services.services.eyebrow}
            title={services.services.title}
          />
          <div className="mt-12">
            <ServiceList
              services={services.services.items}
              showDeliverables
              testId="services-service-list"
            />
          </div>
        </div>
      </Section>

      <Section data-testid="services-process" tone="subtle">
        <div className="reveal">
          <SectionHeading
            description={services.process.description}
            eyebrow={services.process.eyebrow}
            title={services.process.title}
          />
          <DetailList
            className="mt-12"
            columns="three"
            items={services.process.steps}
            numbered
            testId="services-process-list"
          />
        </div>
      </Section>

      <CtaSection
        description={services.cta.description}
        primaryAction={services.cta.primaryAction}
        secondaryAction={services.cta.secondaryAction}
        testId="services-cta"
        title={services.cta.title}
      />
    </>
  );
}
