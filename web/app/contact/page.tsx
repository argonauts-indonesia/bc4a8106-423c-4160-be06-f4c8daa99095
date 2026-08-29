import {
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getContactContent, getSiteContent } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

const contactIcons: Record<string, LucideIcon> = {
  email: Mail,
  "new-business": Mail,
  phone: Phone,
  whatsapp: MessageCircle,
};

function ContactChannelIcon({ id }: { id: string }) {
  const Icon = contactIcons[id] ?? MessageCircle;

  return <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />;
}

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getContactContent();

  return buildPageMetadata({ path: "/contact", seo: contact.seo });
}

export default async function ContactPage() {
  const [contact, site] = await Promise.all([
    getContactContent(),
    getSiteContent(),
  ]);

  return (
    <>
      <HeroSection
        description={contact.hero.description}
        eyebrow={contact.hero.eyebrow}
        primaryAction={contact.hero.primaryAction}
        testId="contact-hero"
        title={contact.hero.title}
      />

      <Section data-testid="contact-channels">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 className="font-mono text-xs tracking-[0.22em] text-brand uppercase">
              Kanal Langsung
            </h2>
            <ul className="mt-8 border-t border-border">
              {site.contact.channels.map((channel) => {
                const isExternal = channel.href.startsWith("https://");

                return (
                  <li className="border-b border-border py-5" key={channel.id}>
                    <span className="flex items-center gap-2 text-sm text-muted">
                      <ContactChannelIcon id={channel.id} />
                      {channel.label}
                    </span>
                    <a
                      className="mt-1 inline-flex items-center gap-3 rounded-sm font-display text-xl tracking-tight text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:text-2xl"
                      data-testid={`contact-channel-${channel.id}`}
                      href={channel.href}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      target={isExternal ? "_blank" : undefined}
                    >
                      {channel.value}
                      {isExternal ? (
                        <>
                          <ExternalLink
                            aria-hidden="true"
                            className="size-4 shrink-0"
                            strokeWidth={1.5}
                          />
                          <span className="sr-only"> (tab baru)</span>
                        </>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex gap-3 text-sm leading-6 text-muted">
              <Clock
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-brand"
                strokeWidth={1.5}
              />
              {contact.responseNote}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-[0.22em] text-brand uppercase">
              Lokasi
            </h2>
            <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
              {site.contact.offices.map((office) => (
                <li
                  className="border-t border-border pt-6"
                  data-testid={`contact-office-${office.id}`}
                  key={office.id}
                >
                  <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-foreground">
                    <MapPin
                      aria-hidden="true"
                      className="size-5 shrink-0 text-brand"
                      strokeWidth={1.5}
                    />
                    {office.name}
                  </h3>
                  <address className="mt-3 text-sm leading-6 text-muted not-italic">
                    {office.addressLines.map((line) => (
                      <span className="block" key={line}>
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="mt-3 flex items-start gap-2 font-mono text-xs tracking-[0.14em] text-muted uppercase">
                    <Clock
                      aria-hidden="true"
                      className="size-4 shrink-0"
                      strokeWidth={1.5}
                    />
                    {office.hours}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section data-testid="contact-briefing" tone="subtle">
        <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <SectionHeading
            description={contact.briefing.description}
            eyebrow={contact.briefing.eyebrow}
            title={contact.briefing.title}
          />
          <ul className="space-y-4" data-testid="contact-briefing-list">
            {contact.briefing.items.map((item) => (
              <li
                className="flex gap-4 border-b border-border pb-4 text-base leading-7 text-foreground"
                key={item}
              >
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-brand"
                  strokeWidth={1.75}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaSection
        description={contact.cta.description}
        primaryAction={contact.cta.primaryAction}
        secondaryAction={contact.cta.secondaryAction}
        testId="contact-cta"
        title={contact.cta.title}
      />
    </>
  );
}
