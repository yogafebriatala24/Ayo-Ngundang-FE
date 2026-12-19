import React from "react";
import { CulturalDivider } from "./CulturalOrnament";
import type { CulturalVisualTokens } from "@/lib/api";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tokens: CulturalVisualTokens;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tokens,
}: SectionHeadingProps) {
  return (
    <div className="text-center max-w-xl mx-auto">
      {eyebrow && (
        <p
          className="text-xs uppercase tracking-[0.26em] font-medium mb-2"
          style={{ color: tokens.accentHex }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl tracking-tight leading-tight ${tokens.displayFontClass} ${tokens.textPrimary}`}
      >
        {title}
      </h2>
      <CulturalDivider cultureKey={tokens.cultureKey} color={tokens.accentHex} />
      {subtitle && (
        <p className={`text-sm sm:text-base leading-relaxed ${tokens.textMuted}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
