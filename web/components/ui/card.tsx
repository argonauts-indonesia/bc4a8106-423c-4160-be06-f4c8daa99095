import type { ComponentPropsWithoutRef } from "react";

import { classNames } from "@/lib/class-names";

export type CardProps = ComponentPropsWithoutRef<"article">;

export function Card({ className, ...props }: CardProps) {
  return (
    <article
      className={classNames(
        "rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8",
        className,
      )}
      {...props}
    />
  );
}
