import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock,
  Files,
  Handshake,
  Hammer,
  Images,
  LayoutGrid,
  MapPin,
  Radio,
  ShieldCheck,
  Store,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { classNames } from "@/lib/class-names";

const statIcons: Record<string, LucideIcon> = {
  years: CalendarDays,
  founded: CalendarDays,
  projects: BriefcaseBusiness,
  cities: MapPin,
  team: Users,
  clients: Handshake,
  activation: Store,
  reach: Radio,
  visitors: Users,
  buildtime: Hammer,
  downtime: ShieldCheck,
  duration: Clock,
  shootdays: CalendarDays,
  cutdowns: Files,
  attendees: Users,
  rooms: LayoutGrid,
  ontime: CheckCircle2,
  assets: Images,
  engagement: TrendingUp,
};

function StatIcon({ id }: { id: string }) {
  const Icon = statIcons[id] ?? TrendingUp;

  return (
    <Icon
      aria-hidden="true"
      className="size-5 text-brand"
      strokeWidth={1.5}
    />
  );
}

export interface StatItem {
  id: string;
  label: string;
  value: ReactNode;
  description?: ReactNode;
}

export interface StatGridProps
  extends Omit<ComponentPropsWithoutRef<"dl">, "children"> {
  items: readonly StatItem[];
  testId?: string;
}

export function StatGrid({
  className,
  items,
  testId = "stats-grid",
  ...props
}: StatGridProps) {
  return (
    <dl
      className={classNames(
        "grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
      data-testid={testId}
      {...props}
    >
      {items.map((item) => (
        <div
          className="bg-surface p-6 sm:p-8"
          data-testid={`${testId}-item-${item.id}`}
          key={item.id}
        >
          <dt className="flex items-center gap-3 text-sm font-medium text-muted">
            <StatIcon id={item.id} />
            {item.label}
          </dt>
          <dd className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {item.value}
          </dd>
          {item.description ? (
            <dd className="mt-2 text-sm leading-6 text-muted">
              {item.description}
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
