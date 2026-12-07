import React from "react";

/**
 * Custom Architectural & Islamic Geometric Icons for Masjid Al-Ishlah
 * R-04 Purpose: Derived from Masjid Al-Ishlah's diamond-crowned vertical facade slits,
 * 8-pointed Rub el Hizb emblem, minaret silhouette, and real program domains.
 */

export function DiamondSlitMotif({ className = "w-4 h-8" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 44"
      fill="none"
      className={className}
    >
      <path
        d="M10 2L17 9L10 16L3 9L10 2Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect x="8.25" y="15" width="3.5" height="27" fill="currentColor" />
    </svg>
  );
}

export function RubElHizbIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function MinaretArchIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2V5M9.5 5H14.5V9H9.5V5ZM8 9H16V21H8V9ZM4 13H8V21H4V13ZM16 13H20V21H16V13ZM2 21H22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 12L13.5 13.5L12 15L10.5 13.5L12 12Z" fill="currentColor" />
    </svg>
  );
}

export function ZisScaleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 3V20M7 20H17M5 7H19M5 7L2.5 13H7.5L5 7ZM19 7L16.5 13H21.5L19 7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 13C2.5 14.38 3.62 15.5 5 15.5C6.38 15.5 7.5 14.38 7.5 13M16.5 13C16.5 14.38 17.62 15.5 19 15.5C20.38 15.5 21.5 14.38 21.5 13"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function PerelekGrainIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 21V6M12 9C9.5 9 7.5 7 7.5 4.5C10 4.5 12 6.5 12 9ZM12 13C14.5 13 16.5 11 16.5 8.5C14 8.5 12 10.5 12 13ZM12 17C9.5 17 7.5 15 7.5 12.5C10 12.5 12 14.5 12 17ZM12 9C14.5 9 16.5 7 16.5 4.5C14 4.5 12 6.5 12 9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QuranMushafIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 6C10.2 4.8 7.5 4.3 4 4.5V18.5C7.5 18.3 10.2 18.8 12 20M12 6C13.8 4.8 16.5 4.3 20 4.5V18.5C16.5 18.3 13.8 18.8 12 20M12 6V20"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 9.5H9.5M7 12.5H9.5M14.5 9.5H17M14.5 12.5H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RishlahCrestIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2L20 7V17L12 22L4 17V7L12 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 7L16 12L12 17L8 12L12 7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PrayerClockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 7V12L15.5 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MapPinArchIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 21C16 16.8 18.5 13.4 18.5 9.5C18.5 5.91 15.59 3 12 3C8.41 3 5.5 5.91 5.5 9.5C5.5 13.4 8 16.8 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M12 7L14.2 9.5L12 12L9.8 9.5L12 7Z" fill="currentColor" />
    </svg>
  );
}
