import { NavLink } from "@/components/navigation/nav-link";
import type { NavigationItem } from "@/components/navigation/types";
import { classNames } from "@/lib/class-names";

export interface SiteNavigationProps {
  ariaLabel?: string;
  className?: string;
  items: readonly NavigationItem[];
  orientation?: "horizontal" | "vertical";
  testId?: string;
}

export function SiteNavigation({
  ariaLabel = "Navigasi utama",
  className,
  items,
  orientation = "horizontal",
  testId = "main-navigation",
}: SiteNavigationProps) {
  return (
    <nav aria-label={ariaLabel} className={className} data-testid={testId}>
      <ul
        className={classNames(
          "flex",
          orientation === "horizontal"
            ? "items-center gap-1"
            : "flex-col items-stretch gap-1",
        )}
      >
        {items.map((item) => (
          <li key={item.id}>
            <NavLink
              className={
                orientation === "vertical"
                  ? "flex min-h-11 items-center text-base"
                  : undefined
              }
              href={item.href}
              testId={`${testId}-link-${item.id}`}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
