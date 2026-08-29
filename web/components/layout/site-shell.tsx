import type { ReactNode } from "react";

import { classNames } from "@/lib/class-names";

export interface SiteShellProps {
  children: ReactNode;
  footer: ReactNode;
  header: ReactNode;
  mainClassName?: string;
}

export function SiteShell({
  children,
  footer,
  header,
  mainClassName,
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-md bg-brand px-4 py-2 font-semibold text-brand-foreground shadow-lg transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-focus"
        data-testid="skip-navigation-link"
        href="#main-content"
      >
        Lewati ke konten utama
      </a>
      {header}
      <main
        className={classNames("flex-1", mainClassName)}
        data-testid="site-main"
        id="main-content"
      >
        {children}
      </main>
      {footer}
    </div>
  );
}
