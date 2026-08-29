"use client";

import { CircleAlert, MessageCircle, RefreshCw } from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { systemContent } from "@/content/system";

export interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ reset }: ErrorBoundaryProps) {
  const { error: errorCopy } = systemContent;

  return (
    <Section
      className="py-24 sm:py-32 lg:py-40"
      data-testid="error-page"
      spacing="none"
    >
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-brand uppercase">
        <CircleAlert aria-hidden="true" className="size-5" strokeWidth={1.5} />
        {errorCopy.code}
      </p>
      <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
        {errorCopy.title}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
        {errorCopy.description}
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button
          data-testid="error-retry"
          onClick={reset}
          size="large"
          type="button"
        >
          {errorCopy.retryLabel}
          <RefreshCw
            aria-hidden="true"
            className="size-4"
            strokeWidth={1.75}
          />
        </Button>
        <ButtonLink
          data-testid="error-contact"
          href={errorCopy.action.href}
          size="large"
          variant="outline"
        >
          {errorCopy.action.label}
          <MessageCircle
            aria-hidden="true"
            className="size-4"
            strokeWidth={1.75}
          />
        </ButtonLink>
      </div>
    </Section>
  );
}
