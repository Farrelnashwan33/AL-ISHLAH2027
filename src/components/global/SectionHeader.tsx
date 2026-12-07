import Link from "next/link";
import React from "react";
import { DiamondSlitMotif } from "@/components/icons/IslamicIcons";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  dark?: boolean;
}

/**
 * SectionHeader sits directly over the continuous fullscreen 3D environment
 * on every page, using high-contrast white & muted-gold typography.
 */
export function SectionHeader({
  kicker,
  title,
  subtitle,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-white/14 pb-5 md:flex-row md:items-end">
      <div className="flex items-start gap-3">
        <DiamondSlitMotif className="mt-1 h-9 w-4 shrink-0 text-[#34d399]" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ebd094] story-text-shadow">
            {kicker}
          </p>
          <h2 className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl story-text-shadow">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/88 story-text-shadow">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="tap-target self-start rounded-[10px] border border-white/24 bg-[#06231a]/55 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#34d399] hover:bg-white/14"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
