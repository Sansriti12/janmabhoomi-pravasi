import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Official Janmabhoomi Pravasi Brand Logo Component
 * Displays the complete official brand identity:
 * - Janmabhoomi Group Heritage Emblem (Open Book & Pen Nib)
 * - Official Gujarati "જન્મભૂમિ પ્રવાસી" bold logotype in vibrant official red
 * - Sub-masthead bar: "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન"
 */
export function BrandLogo({
  compact = false,
  priority = true,
  className = "",
}: BrandLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-start shrink-0 ${
        compact ? "h-9 sm:h-11" : "h-10 sm:h-12 md:h-14"
      } ${className}`}
    >
      <img
        src={
          compact
            ? "/assets/logos/janmabhoomi-pravasi-compact.svg"
            : "/assets/logos/janmabhoomi-pravasi-logo.svg"
        }
        alt="જન્મભૂમિ પ્રવાસી - Janmabhoomi Pravasi | સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન"
        className={`w-auto object-contain transition-all duration-200 select-none ${
          compact ? "h-9 sm:h-11 max-h-[46px]" : "h-10 sm:h-12 md:h-14 max-h-[58px]"
        }`}
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
}
