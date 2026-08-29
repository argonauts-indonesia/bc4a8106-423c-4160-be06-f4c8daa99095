import type { Metadata } from "next";

import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectIndex } from "@/components/sections/project-index";
import { ServiceList } from "@/components/sections/service-list";
import { StatGrid } from "@/components/sections/stat-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { ActionIcon } from "@/components/ui/action-icon";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getHomeContent,
  getProjectsBySlugs,
  getServicesByIds,
  getSiteContent,
} from "@/content";
import { buildPageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomeContent();

  return buildPageMetadata({ path: "/", seo: home.seo, titleIsComplete: true });
}

export default async function HomePage() {
  const home = await getHomeContent();
  const [site, capabilities, featuredProjects] = await Promise.all([
    getSiteContent(),
    getServicesByIds(home.capabilities.serviceIds),
    getProjectsBySlugs(home.featuredWorks.projectSlugs),
  ]);

  const [headOffice] = site.contact.offices;
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand.name,
    legalName: site.brand.legalName,
    description: site.brand.descriptor,
    url: siteUrl,
    sameAs: site.social.map((channel) => channel.href),
    address: headOffice
      ? {
          "@type": "PostalAddress",
          streetAddress: headOffice.addressLines.join(", "),
          addressCountry: "ID",
        }
      : undefined,
    contactPoint: site.contact.channels.map((channel) => ({
      "@type": "ContactPoint",
      contactType: channel.label,
      ...(channel.href.startsWith("mailto:")
        ? { email: channel.value }
        : { telephone: channel.value }),
    })),
  };

  return (
    <>
      <JsonLd data={organizationSchema} testId="home-organization-schema" />
      <HeroSection
        description={home.hero.description}
        eyebrow={home.hero.eyebrow}
        meta={home.hero.meta}
        primaryAction={home.hero.primaryAction}
        secondaryAction={home.hero.secondaryAction}
        size="landing"
        testId="home-hero"
        title={home.hero.title}
      />

      <Section data-testid="home-manifesto">
        <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <SectionHeading
            eyebrow={home.manifesto.eyebrow}
            title={home.manifesto.title}
          />
          <div className="space-y-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {home.manifesto.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section data-testid="home-capabilities" tone="subtle">
        <div className="reveal">
          <SectionHeading
            description={home.capabilities.description}
            eyebrow={home.capabilities.eyebrow}
            title={home.capabilities.title}
          />
          <div className="mt-12">
            <ServiceList services={capabilities} testId="home-service-list" />
          </div>
          <ButtonLink
            className="mt-10"
            data-testid="home-capabilities-cta"
            href={home.capabilities.action.href}
            variant="outline"
          >
            {home.capabilities.action.label}
            <ActionIcon id={home.capabilities.action.id} />
          </ButtonLink>
        </div>
      </Section>

      <Section data-testid="home-featured-works">
        <div className="reveal">
          <SectionHeading
            description={home.featuredWorks.description}
            eyebrow={home.featuredWorks.eyebrow}
            title={home.featuredWorks.title}
          />
          <div className="mt-12">
            <ProjectIndex
              projects={featuredProjects}
              testId="home-project-index"
            />
          </div>
          <ButtonLink
            className="mt-10"
            data-testid="home-featured-works-cta"
            href={home.featuredWorks.action.href}
            variant="outline"
          >
            {home.featuredWorks.action.label}
            <ActionIcon id={home.featuredWorks.action.id} />
          </ButtonLink>
        </div>
      </Section>

      <Section data-testid="home-impact" tone="subtle">
        <div className="reveal">
          <SectionHeading
            eyebrow={home.impact.eyebrow}
            title={home.impact.title}
          />
          <StatGrid
            className="mt-12"
            items={home.impact.items}
            testId="home-impact-stats"
          />
        </div>
      </Section>

      <CtaSection
        description={home.cta.description}
        primaryAction={home.cta.primaryAction}
        secondaryAction={home.cta.secondaryAction}
        testId="home-cta"
        title={home.cta.title}
      />
    </>
  );
}
