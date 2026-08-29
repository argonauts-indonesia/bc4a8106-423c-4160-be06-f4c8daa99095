"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { SiteNavigation } from "@/components/navigation/site-navigation";
import type { NavigationItem } from "@/components/navigation/types";
import { ActionIcon } from "@/components/ui/action-icon";
import { ButtonLink } from "@/components/ui/button";

export interface MobileNavigationProps {
  action?: NavigationItem;
  items: readonly NavigationItem[];
}

/**
 * The panel keeps native <details> semantics for keyboard and screen reader
 * behavior. A client boundary is required only because client-side navigation
 * does not reset the open state, and because <details> ignores Escape.
 */
export function MobileNavigation({ action, items }: MobileNavigationProps) {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }, [pathname]);

  return (
    <details
      className="group relative md:hidden"
      data-testid="mobile-navigation"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !detailsRef.current?.open) {
          return;
        }

        detailsRef.current.open = false;
        summaryRef.current?.focus();
      }}
      ref={detailsRef}
    >
      <summary
        className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md border border-muted/60 text-foreground transition-colors marker:hidden hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden"
        data-testid="mobile-navigation-toggle"
        ref={summaryRef}
      >
        <span className="sr-only">Menu navigasi</span>
        <Menu
          aria-hidden="true"
          className="size-5 group-open:hidden"
          strokeWidth={1.75}
        />
        <X
          aria-hidden="true"
          className="hidden size-5 group-open:block"
          strokeWidth={1.75}
        />
      </summary>
      <div className="absolute right-0 z-50 mt-3 w-[min(20rem,calc(100vw-2.5rem))] rounded-xl border border-border bg-surface p-3 shadow-lg">
        <SiteNavigation
          ariaLabel="Navigasi seluler"
          items={items}
          orientation="vertical"
          testId="mobile-navigation-links"
        />
        {action ? (
          <ButtonLink
            className="mt-3 w-full"
            data-testid="mobile-navigation-cta"
            href={action.href}
            size="small"
          >
            {action.label}
            <ActionIcon id={action.id} />
          </ButtonLink>
        ) : null}
      </div>
    </details>
  );
}
