import {
  CalendarCheck,
  Check,
  Clapperboard,
  LayoutTemplate,
  Megaphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import type { ServiceContent } from "@/content/types";

const serviceIcons: Record<string, LucideIcon> = {
  "brand-campaign": Megaphone,
  "film-production": Clapperboard,
  "brand-experience": LayoutTemplate,
  "event-management": CalendarCheck,
};

function ServiceIcon({ id }: { id: string }) {
  const Icon = serviceIcons[id] ?? Sparkles;

  return (
    <Icon
      aria-hidden="true"
      className="size-5 text-brand"
      strokeWidth={1.5}
    />
  );
}

export interface ServiceListProps {
  services: readonly ServiceContent[];
  showDeliverables?: boolean;
  testId?: string;
}

export function ServiceList({
  services,
  showDeliverables = false,
  testId = "service-list",
}: ServiceListProps) {
  return (
    <ol className="border-t border-border" data-testid={testId}>
      {services.map((service, index) => (
        <li
          className="scroll-mt-24 border-b border-border py-10 sm:py-12"
          data-testid={`${testId}-item-${service.id}`}
          id={service.id}
          key={service.id}
        >
          <div className="grid gap-x-10 gap-y-6 md:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[3rem_minmax(0,22rem)_minmax(0,1fr)]">
            <div className="flex items-center gap-3 md:block">
              <ServiceIcon id={service.id} />
              <span className="font-mono text-xs tracking-[0.18em] text-muted md:mt-3 md:block">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
              {service.title}
            </h3>
            <div>
              <p className="max-w-2xl text-base leading-7 text-muted">
                {service.summary}
              </p>
              {showDeliverables ? (
                <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {service.deliverables.map((deliverable) => (
                    <li
                      className="flex gap-3 text-sm leading-6 text-foreground"
                      key={deliverable}
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-brand"
                        strokeWidth={1.75}
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
