import type { ReactNode } from "react";

import type { NavigationItem } from "@/components/navigation/types";
import { ActionIcon } from "@/components/ui/action-icon";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export interface CtaSectionProps {
  description?: ReactNode;
  primaryAction: NavigationItem;
  secondaryAction?: NavigationItem;
  testId?: string;
  title: ReactNode;
}

export function CtaSection({
  description,
  primaryAction,
  secondaryAction,
  testId = "cta-section",
  title,
}: CtaSectionProps) {
  return (
    <Section data-testid={testId} spacing="compact" tone="brand">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="font-display text-balance text-3xl leading-[1.1] font-normal tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description ? (
            <div className="mt-4 max-w-2xl text-pretty leading-7 text-brand-foreground/80">
              {description}
            </div>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink
            data-testid={`${testId}-primary-cta`}
            href={primaryAction.href}
            size="large"
            variant="inverse"
          >
            {primaryAction.label}
            <ActionIcon id={primaryAction.id} />
          </ButtonLink>
          {secondaryAction ? (
            <ButtonLink
              data-testid={`${testId}-secondary-cta`}
              href={secondaryAction.href}
              size="large"
              variant="inverse-outline"
            >
              {secondaryAction.label}
              <ActionIcon id={secondaryAction.id} />
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
