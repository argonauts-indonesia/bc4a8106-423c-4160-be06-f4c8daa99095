import { FileQuestion, House } from "lucide-react";
import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { systemContent } from "@/content/system";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  const { notFound } = systemContent;

  return (
    <Section
      className="py-24 sm:py-32 lg:py-40"
      data-testid="not-found-page"
      spacing="none"
    >
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-brand uppercase">
        <FileQuestion aria-hidden="true" className="size-5" strokeWidth={1.5} />
        {notFound.code}
      </p>
      <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
        {notFound.title}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
        {notFound.description}
      </p>
      <ButtonLink
        className="mt-10"
        data-testid="not-found-action"
        href={notFound.action.href}
        size="large"
      >
        {notFound.action.label}
        <House aria-hidden="true" className="size-4" strokeWidth={1.75} />
      </ButtonLink>
    </Section>
  );
}
