import Link from "next/link";
import type { ReactNode } from "react";

import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { SiteNavigation } from "@/components/navigation/site-navigation";
import type { NavigationItem } from "@/components/navigation/types";
import { ActionIcon } from "@/components/ui/action-icon";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export interface SiteHeaderProps {
  action?: NavigationItem;
  brand: ReactNode;
  brandHref?: string;
  brandLabel: string;
  navigationItems: readonly NavigationItem[];
}

export function SiteHeader({
  action,
  brand,
  brandHref = "/",
  brandLabel,
  navigationItems,
}: SiteHeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm"
      data-testid="site-header"
    >
      <Container className="flex min-h-18 items-center justify-between gap-6">
        <Link
          aria-label={brandLabel}
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          data-testid="site-logo"
          href={brandHref}
        >
          {brand}
        </Link>
        <div className="hidden items-center gap-4 md:flex">
          <SiteNavigation items={navigationItems} />
          {action ? (
            <ButtonLink
              data-testid="site-header-cta"
              href={action.href}
              size="small"
            >
              {action.label}
              <ActionIcon id={action.id} />
            </ButtonLink>
          ) : null}
        </div>
        <MobileNavigation action={action} items={navigationItems} />
      </Container>
    </header>
  );
}
