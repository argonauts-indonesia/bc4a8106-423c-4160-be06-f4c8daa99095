import { Aperture } from "lucide-react";

import { MediaFrame } from "@/components/ui/media-frame";
import type { MediaAsset } from "@/content/types";
import { classNames } from "@/lib/class-names";

const frameLayouts = [
  {
    className: "md:col-span-8",
    ratio: "landscape" as const,
    sizes: "(min-width: 1280px) 768px, (min-width: 768px) 66vw, 100vw",
  },
  {
    className: "md:col-span-4 md:mt-20 lg:mt-28",
    ratio: "portrait" as const,
    sizes: "(min-width: 1280px) 384px, (min-width: 768px) 33vw, 100vw",
  },
  {
    className:
      "md:col-span-7 md:col-start-3 lg:col-start-2 lg:-mt-10",
    ratio: "wide" as const,
    sizes: "(min-width: 1280px) 672px, (min-width: 768px) 58vw, 100vw",
  },
] as const;

export interface ProjectGalleryProps {
  assets: readonly MediaAsset[];
  testId?: string;
}

export function ProjectGallery({
  assets,
  testId = "project-gallery",
}: ProjectGalleryProps) {
  if (assets.length === 0) {
    return (
      <MediaFrame
        fallbackLabel="Dokumentasi proyek menyusul"
        media={null}
        ratio="wide"
        testId={`${testId}-empty`}
      />
    );
  }

  return (
    <div
      className="grid gap-x-5 gap-y-10 md:grid-cols-12 md:gap-y-14 lg:gap-x-7"
      data-testid={testId}
    >
      {assets.map((asset, index) => {
        const layout = frameLayouts[index] ?? {
          className: "md:col-span-6",
          ratio: "landscape" as const,
          sizes: "(min-width: 1280px) 576px, (min-width: 768px) 50vw, 100vw",
        };

        return (
          <figure
            className={classNames("reveal", layout.className)}
            data-testid={`${testId}-item-${asset.id}`}
            key={asset.id}
          >
            <MediaFrame
              fallbackLabel="Dokumentasi proyek menyusul"
              media={asset}
              motion
              ratio={layout.ratio}
              sizes={layout.sizes}
              testId={`${testId}-frame-${asset.id}`}
            />
            <figcaption className="mt-4 flex items-start justify-between gap-5 border-t border-border pt-3">
              <span className="flex shrink-0 items-center gap-2 font-mono text-[0.68rem] tracking-[0.18em] text-brand uppercase">
                <Aperture aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                {String(index + 1).padStart(2, "0")}
              </span>
              {asset.caption ? (
                <span className="max-w-sm text-right text-sm leading-6 text-muted">
                  {asset.caption}
                </span>
              ) : null}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
