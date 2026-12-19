import React from "react";
import type { CouplePerson } from "@/types/invitation";
import { resolveMediaUrl, type CulturalVisualTokens } from "@/lib/api";

export function CoupleCard({
  person,
  roleLabel,
  tokens,
}: {
  person: CouplePerson;
  roleLabel: string;
  tokens: CulturalVisualTokens;
}) {
  const photoSrc = resolveMediaUrl(person.photo_url) || "/images/demo-bride.svg";

  return (
    <div
      className={`rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} p-6 sm:p-8 text-center backdrop-blur-sm shadow-xl`}
    >
      <div className="relative mx-auto w-44 h-52 sm:w-48 sm:h-56 mb-6">
        <div
          className="absolute inset-0 rounded-t-full rounded-b-3xl border-2"
          style={{ borderColor: tokens.accentHex }}
        />
        <div className="absolute inset-2 overflow-hidden rounded-t-full rounded-b-2xl bg-black/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt={person.full_name}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <span
        className="text-[11px] uppercase tracking-[0.22em] font-semibold"
        style={{ color: tokens.accentHex }}
      >
        {roleLabel}
      </span>
      <h3
        className={`mt-2 text-2xl sm:text-3xl ${tokens.displayFontClass} ${tokens.textPrimary}`}
      >
        {person.full_name}
      </h3>
      <p className={`mt-2 text-sm leading-relaxed ${tokens.textMuted}`}>
        {person.parents}
      </p>
    </div>
  );
}
