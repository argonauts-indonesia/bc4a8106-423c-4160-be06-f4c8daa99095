export interface MediaAsset {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface LinkContent {
  id: string;
  label: string;
  href: string;
}

export interface SeoContent {
  title: string;
  description: string;
}

export interface BrandContent {
  name: string;
  legalName: string;
  tagline: string;
  descriptor: string;
}

export interface ContactChannelContent {
  id: string;
  label: string;
  value: string;
  href: string;
}

export interface OfficeContent {
  id: string;
  name: string;
  addressLines: readonly string[];
  hours: string;
}

export interface FooterGroupContent {
  id: string;
  label: string;
  links: readonly LinkContent[];
}

export interface StatContent {
  id: string;
  label: string;
  value: string;
  description?: string;
}

export interface StepContent {
  id: string;
  title: string;
  description: string;
}

export interface ValueContent {
  id: string;
  title: string;
  description: string;
}

export interface ServiceContent {
  id: string;
  title: string;
  summary: string;
  deliverables: readonly string[];
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: LinkContent;
  secondaryAction?: LinkContent;
  meta?: readonly string[];
}

export interface CtaContent {
  title: string;
  description: string;
  primaryAction: LinkContent;
  secondaryAction?: LinkContent;
}

export interface ProseSectionContent {
  id: string;
  title: string;
  body: readonly string[];
}

export interface SiteContent {
  brand: BrandContent;
  navigation: readonly LinkContent[];
  headerAction: LinkContent;
  footer: {
    description: string;
    groups: readonly FooterGroupContent[];
    copyrightTemplate: string;
  };
  contact: {
    channels: readonly ContactChannelContent[];
    offices: readonly OfficeContent[];
  };
  social: readonly LinkContent[];
  seo: SeoContent & {
    siteName: string;
    locale: string;
  };
}

export interface HomeContent {
  seo: SeoContent;
  hero: HeroContent;
  manifesto: {
    eyebrow: string;
    title: string;
    body: readonly string[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    description: string;
    serviceIds: readonly string[];
    action: LinkContent;
  };
  featuredWorks: {
    eyebrow: string;
    title: string;
    description: string;
    projectSlugs: readonly string[];
    action: LinkContent;
  };
  impact: {
    eyebrow: string;
    title: string;
    items: readonly StatContent[];
  };
  cta: CtaContent;
}

export interface AboutContent {
  seo: SeoContent;
  hero: HeroContent;
  story: {
    eyebrow: string;
    title: string;
    body: readonly string[];
  };
  values: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly ValueContent[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly ValueContent[];
  };
  stats: readonly StatContent[];
  cta: CtaContent;
}

export interface ServicesContent {
  seo: SeoContent;
  hero: HeroContent;
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly ServiceContent[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: readonly StepContent[];
  };
  cta: CtaContent;
}

export interface WorksContent {
  seo: SeoContent;
  hero: HeroContent;
  index: {
    eyebrow: string;
    title: string;
    description: string;
  };
  cta: CtaContent;
}

export interface ProjectContent {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  location: string;
  summary: string;
  cover: MediaAsset | null;
  assets: readonly MediaAsset[];
  scope: readonly string[];
  sections: readonly ProseSectionContent[];
  impact: readonly StatContent[];
  seo: SeoContent;
}

export interface ContactPageContent {
  seo: SeoContent;
  hero: HeroContent;
  briefing: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly string[];
  };
  responseNote: string;
  cta: CtaContent;
}

export interface SystemContent {
  notFound: {
    code: string;
    title: string;
    description: string;
    action: LinkContent;
  };
  error: {
    code: string;
    title: string;
    description: string;
    retryLabel: string;
    action: LinkContent;
  };
}
