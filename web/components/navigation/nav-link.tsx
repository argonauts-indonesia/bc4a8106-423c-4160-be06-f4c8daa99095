"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { classNames } from "@/lib/class-names";

export interface NavLinkProps {
  children: ReactNode;
  className?: string;
  href: string;
  testId?: string;
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLink({ children, className, href, testId }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = isActivePath(pathname, href);

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={classNames(
        "block rounded-sm px-3 py-2 text-sm font-medium tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus",
        isActive ? "text-brand" : "text-muted hover:text-foreground",
        className,
      )}
      data-testid={testId}
      href={href}
    >
      {children}
    </Link>
  );
}
