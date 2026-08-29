import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { ProjectContent } from "@/content/types";

export interface ProjectIndexProps {
  projects: readonly ProjectContent[];
  testId?: string;
}

export function ProjectIndex({
  projects,
  testId = "project-index",
}: ProjectIndexProps) {
  return (
    <ol className="border-t border-border" data-testid={testId}>
      {projects.map((project, index) => (
        <li className="border-b border-border" key={project.slug}>
          <Link
            className="group grid gap-x-10 gap-y-4 py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:py-10 md:grid-cols-[3rem_minmax(0,1fr)_5rem]"
            data-testid={`${testId}-item-${project.slug}`}
            href={`/works/${project.slug}`}
          >
            <span className="font-mono text-xs tracking-[0.18em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="block">
              <span className="block font-display text-2xl leading-tight tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-3xl">
                {project.title}
              </span>
              <span className="mt-3 block font-mono text-xs tracking-[0.16em] text-muted uppercase">
                {project.client} — {project.category}
              </span>
              <span className="mt-4 block max-w-2xl text-sm leading-6 text-muted">
                {project.summary}
              </span>
            </span>
            <span className="flex items-center justify-between gap-3 font-mono text-xs tracking-[0.18em] text-muted md:flex-col md:items-end md:text-right">
              <span>{project.year}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 text-brand"
                strokeWidth={1.5}
              />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
