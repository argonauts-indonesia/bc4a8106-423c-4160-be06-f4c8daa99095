import type { ComponentPropsWithoutRef } from "react";

import { classNames } from "@/lib/class-names";
import { Container, type ContainerProps } from "@/components/ui/container";

const toneClasses = {
  default: "bg-background text-foreground",
  subtle: "bg-surface-muted text-foreground",
  brand: "bg-brand text-brand-foreground",
} as const;

const spacingClasses = {
  compact: "py-12 sm:py-16",
  default: "py-16 sm:py-24",
  none: "",
} as const;

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  containerClassName?: string;
  containerSize?: ContainerProps["size"];
  spacing?: keyof typeof spacingClasses;
  tone?: keyof typeof toneClasses;
}

export function Section({
  children,
  className,
  containerClassName,
  containerSize,
  spacing = "default",
  tone = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={classNames(
        "scroll-mt-20",
        toneClasses[tone],
        spacingClasses[spacing],
        className,
      )}
      {...props}
    >
      <Container className={containerClassName} size={containerSize}>
        {children}
      </Container>
    </section>
  );
}
