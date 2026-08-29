import {
  CalendarCheck,
  Clapperboard,
  Compass,
  Eye,
  Handshake,
  Lightbulb,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { classNames } from "@/lib/class-names";

const detailIcons: Record<string, LucideIcon> = {
  clarity: Eye,
  craft: Wrench,
  accountability: ShieldCheck,
  partnership: Handshake,
  strategy: Compass,
  creative: Lightbulb,
  production: Clapperboard,
  operations: CalendarCheck,
  discovery: Search,
  delivery: Target,
};

function DetailIcon({ id }: { id: string }) {
  const Icon = detailIcons[id] ?? Sparkles;

  return <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />;
}

const columnClasses = {
  two: "sm:grid-cols-2",
  three: "sm:grid-cols-2 lg:grid-cols-3",
} as const;

export interface DetailItem {
  id: string;
  title: string;
  description: string;
}

export interface DetailListProps {
  className?: string;
  columns?: keyof typeof columnClasses;
  items: readonly DetailItem[];
  numbered?: boolean;
  testId?: string;
}

export function DetailList({
  className,
  columns = "two",
  items,
  numbered = false,
  testId = "detail-list",
}: DetailListProps) {
  const List = numbered ? "ol" : "ul";

  return (
    <List
      className={classNames(
        "grid gap-x-10 gap-y-10",
        columnClasses[columns],
        className,
      )}
      data-testid={testId}
    >
      {items.map((item, index) => (
        <li
          className="border-t border-border pt-6"
          data-testid={`${testId}-item-${item.id}`}
          key={item.id}
        >
          <div className="mb-4 flex items-center justify-between gap-4 text-brand">
            <DetailIcon id={item.id} />
            {numbered ? (
              <span className="font-mono text-xs tracking-[0.18em]">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : null}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted">
            {item.description}
          </p>
        </li>
      ))}
    </List>
  );
}
