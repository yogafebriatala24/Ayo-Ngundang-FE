import React from "react";
import type { CulturalVisualTokens } from "@/lib/api";

export function CountdownBox({
  value,
  label,
  tokens,
}: {
  value: number;
  label: string;
  tokens: CulturalVisualTokens;
}) {
  return (
    <div
      className={`rounded-2xl border ${tokens.borderColor} ${tokens.bgCard} px-3 py-4 text-center backdrop-blur-sm`}
    >
      <div
        className={`text-2xl sm:text-3xl font-bold tabular-nums leading-none ${tokens.displayFontClass}`}
        style={{ color: tokens.accentHex }}
      >
        {String(Math.max(0, value)).padStart(2, "0")}
      </div>
      <div className={`mt-1.5 text-[11px] uppercase tracking-widest ${tokens.textMuted}`}>
        {label}
      </div>
    </div>
  );
}
