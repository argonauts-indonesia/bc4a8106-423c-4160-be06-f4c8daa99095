import type { ComponentPropsWithoutRef } from "react";

import { classNames } from "@/lib/class-names";

const maxWidthClasses = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

type ContainerSize = keyof typeof maxWidthClasses;

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
}

export function Container({
  className,
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={classNames(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        maxWidthClasses[size],
        className,
      )}
      {...props}
    />
  );
}
