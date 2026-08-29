import { ExternalLink, Mail, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import type { NavigationItem } from "@/components/navigation/types";
import { Container } from "@/components/ui/container";

function FooterContactIcon({ href }: { href: string }) {
  const Icon = href.startsWith("mailto:")
    ? Mail
    : href.startsWith("tel:")
      ? Phone
      : null;

  return Icon ? (
    <Icon
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-brand"
      strokeWidth={1.5}
    />
  ) : null;
}

export interface FooterLinkGroup {
  id: string;
  label: string;
  links: readonly NavigationItem[];
}

export interface SiteFooterProps {
  brand: ReactNode;
  copyright: ReactNode;
  description?: ReactNode;
  linkGroups?: readonly FooterLinkGroup[];
  socialLinks?: readonly NavigationItem[];
}

export function SiteFooter({
  brand,
  copyright,
  description,
  linkGroups = [],
  socialLinks = [],
}: SiteFooterProps) {
  return (
    <footer
      className="border-t border-border bg-surface-muted"
      data-testid="site-footer"
    >
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)]">
          <div className="max-w-md">
            <div>{brand}</div>
            {description ? (
              <div className="mt-4 text-sm leading-6 text-muted">
                {description}
              </div>
            ) : null}
          </div>
          {linkGroups.length > 0 ? (
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {linkGroups.map((group) => (
                <nav
                  aria-label={group.label}
                  data-testid={`site-footer-navigation-${group.id}`}
                  key={group.id}
                >
                  <h2 className="text-sm font-semibold text-foreground">
                    {group.label}
                  </h2>
                  <ul className="mt-4 space-y-4">
                    {group.links.map((link) => (
                      <li key={link.id}>
                        <Link
                          className="inline-flex items-start gap-2 rounded-sm text-sm break-words text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                          data-testid={`site-footer-${group.id}-link-${link.id}`}
                          href={link.href}
                        >
                          {group.id === "contact" ? (
                            <FooterContactIcon href={link.href} />
                          ) : null}
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          ) : null}
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>{copyright}</div>
          {socialLinks.length > 0 ? (
            <nav aria-label="Kanal media sosial">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      className="inline-flex items-center gap-1.5 rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      data-testid={`site-footer-social-link-${link.id}`}
                      href={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {link.label}
                      <ExternalLink
                        aria-hidden="true"
                        className="size-3.5"
                        strokeWidth={1.5}
                      />
                      <span className="sr-only"> (tab baru)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
