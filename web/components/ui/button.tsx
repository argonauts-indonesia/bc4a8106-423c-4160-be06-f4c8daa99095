import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { classNames } from "@/lib/class-names";

const variantClasses = {
  primary:
    "bg-brand text-brand-foreground shadow-sm hover:bg-brand-strong",
  secondary: "bg-surface-muted text-foreground hover:bg-border",
  outline:
    "border border-muted/60 bg-surface text-foreground hover:bg-surface-muted",
  ghost: "text-foreground hover:bg-surface-muted",
  inverse: "bg-brand-foreground text-brand hover:bg-surface-muted",
  "inverse-outline":
    "border border-brand-foreground/70 text-brand-foreground hover:bg-brand-foreground/10",
} as const;

const sizeClasses = {
  small: "min-h-10 px-4 py-2 text-sm",
  medium: "min-h-11 px-5 py-2.5 text-sm",
  large: "min-h-12 px-6 py-3 text-base",
} as const;

const focusClasses = {
  primary: "focus-visible:outline-focus",
  secondary: "focus-visible:outline-focus",
  outline: "focus-visible:outline-focus",
  ghost: "focus-visible:outline-focus",
  inverse: "focus-visible:outline-brand-foreground",
  "inverse-outline": "focus-visible:outline-brand-foreground",
} as const;

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

function getButtonClassName({
  className,
  variant = "primary",
  size = "medium",
}: ButtonStyleProps & { className?: string }) {
  return classNames(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    focusClasses[variant],
    sizeClasses[size],
    className,
  );
}

export interface ButtonProps
  extends ComponentPropsWithoutRef<"button">,
    ButtonStyleProps {}

export function Button({
  className,
  size,
  type = "button",
  variant,
  ...props
}: ButtonProps) {
  return (
    <button
      className={getButtonClassName({ className, size, variant })}
      type={type}
      {...props}
    />
  );
}

export interface ButtonLinkProps
  extends ComponentPropsWithoutRef<typeof Link>,
    ButtonStyleProps {}

export function ButtonLink({
  className,
  size,
  variant,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={getButtonClassName({ className, size, variant })}
      {...props}
    />
  );
}
