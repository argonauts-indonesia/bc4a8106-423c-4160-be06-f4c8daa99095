import { ImageOff } from "lucide-react";
import Image from "next/image";

import type { MediaAsset } from "@/content/types";
import { classNames } from "@/lib/class-names";

const ratioClasses = {
  wide: "aspect-[16/9]",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
} as const;

export interface MediaFrameProps {
  className?: string;
  fallbackLabel: string;
  media: MediaAsset | null;
  motion?: boolean;
  priority?: boolean;
  ratio?: keyof typeof ratioClasses;
  sizes?: string;
  testId?: string;
}

export function MediaFrame({
  className,
  fallbackLabel,
  media,
  motion = false,
  priority = false,
  ratio = "wide",
  sizes = "100vw",
  testId = "media-frame",
}: MediaFrameProps) {
  return (
    <div
      className={classNames(
        "group relative overflow-hidden rounded-sm border border-border bg-surface",
        ratioClasses[ratio],
        className,
      )}
      data-testid={testId}
    >
      {media ? (
        <Image
          alt={media.alt}
          className={classNames(
            "object-cover",
            motion &&
              "transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none",
          )}
          fill
          priority={priority}
          sizes={sizes}
          src={media.url}
        />
      ) : (
        <div className="absolute inset-0 flex items-end p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 border-t border-border"
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 border-l border-border"
          />
          <span className="relative flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            <ImageOff
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.5}
            />
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
}
