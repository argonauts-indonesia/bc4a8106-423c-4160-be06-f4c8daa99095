import type { ReactNode } from "react";

import type { NavigationItem } from "@/components/navigation/types";
import { ActionIcon } from "@/components/ui/action-icon";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { classNames } from "@/lib/class-names";

const sizeClasses = {
  landing: "pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-36 lg:pb-28",
  page: "pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20",
} as const;

export interface HeroSectionProps {
  description?: ReactNode;
  eyebrow?: ReactNode;
  meta?: readonly string[];
  primaryAction?: NavigationItem;
  secondaryAction?: NavigationItem;
  size?: keyof typeof sizeClasses;
  testId?: string;
  title: ReactNode;
}

export function HeroSection({
  description,
  eyebrow,
  meta,
  primaryAction,
  secondaryAction,
  size = "page",
  testId = "hero-section",
  title,
}: HeroSectionProps) {
  return (
    <Section
      className={classNames("border-b border-border", sizeClasses[size])}
      data-testid={testId}
      spacing="none"
    >
      <SectionHeading
        data-testid={`${testId}-heading`}
        description={description}
        eyebrow={eyebrow}
        headingAs="h1"
        size={size === "landing" ? "large" : "default"}
        title={title}
      />
      {primaryAction || secondaryAction ? (
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          {primaryAction ? (
            <ButtonLink
              data-testid={`${testId}-primary-cta`}
              href={primaryAction.href}
              size="large"
            >
              {primaryAction.label}
              <ActionIcon id={primaryAction.id} />
            </ButtonLink>
          ) : null}
          {secondaryAction ? (
            <ButtonLink
              data-testid={`${testId}-secondary-cta`}
              href={secondaryAction.href}
              size="large"
              variant="outline"
            >
              {secondaryAction.label}
              <ActionIcon id={secondaryAction.id} />
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
      {meta && meta.length > 0 ? (
        <ul
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 font-mono text-xs tracking-[0.18em] text-muted uppercase"
          data-testid={`${testId}-meta`}
        >
          {meta.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
