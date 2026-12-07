import Link from "next/link";
import React from "react";
import { RubElHizbIcon } from "@/components/icons/IslamicIcons";

interface GlobalCTAProps {
  kicker: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * Transparent glass call-to-action banner so the 3D scene behind every page remains visible.
 */
export function GlobalCTA({
  kicker,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: GlobalCTAProps) {
  return (
    <section className="relative overflow-hidden rounded-[20px] border border-white/16 bg-[#06281e]/52 p-8 text-white shadow-lg sm:p-10">
      <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ebd094]">
            <RubElHizbIcon className="h-4 w-4 text-[#c8a96b]" />
            <span>{kicker}</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl story-text-shadow">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-white/90">{description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="tap-target inline-flex min-h-[46px] items-center rounded-[11px] border border-[#6ee7b7]/50 bg-[#10b981]/85 px-5 py-2.5 text-sm font-bold text-[#04241b] transition-colors hover:bg-[#34d399]"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="tap-target inline-flex min-h-[46px] items-center rounded-[11px] border border-white/28 bg-white/[0.08] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/16"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
