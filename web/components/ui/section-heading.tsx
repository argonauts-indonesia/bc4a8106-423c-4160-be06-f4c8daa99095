import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { classNames } from "@/lib/class-names";

const headingElements = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
} as const;

const headingSizeClasses = {
  default: "text-[1.75rem] sm:text-4xl lg:text-[2.75rem]",
  large: "text-4xl sm:text-5xl lg:text-6xl",
} as const;

export interface SectionHeadingProps
  extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  align?: "left" | "center";
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingAs?: keyof typeof headingElements;
  size?: keyof typeof headingSizeClasses;
  title: ReactNode;
}

export function SectionHeading({
  align = "left",
  className,
  description,
  eyebrow,
  headingAs = "h2",
  size = "default",
  title,
  ...props
}: SectionHeadingProps) {
  const Heading = headingElements[headingAs];

  return (
    <div
      className={classNames(
        size === "large" ? "max-w-4xl" : "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p className="mb-5 font-mono text-xs tracking-[0.22em] text-brand uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={classNames(
          "font-display text-balance leading-[1.08] font-normal tracking-tight",
          headingSizeClasses[size],
        )}
      >
        {title}
      </Heading>
      {description ? (
        <div className="mt-6 max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {description}
        </div>
      ) : null}
    </div>
  );
}
