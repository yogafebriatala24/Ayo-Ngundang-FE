"use client";

import React from "react";
import { CalendarPlus } from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { resolveMediaUrl, type CulturalVisualTokens } from "@/lib/api";
import {
  CandiBentarBaliSvg,
  CulturalBackdropPattern,
  GununganWayangSvg,
  KerisJawaSvg,
  KujangSvg,
  SigerSundaSvg,
} from "../atoms/CulturalOrnament";

export function HeroSection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  const buildGoogleCalendarUrl = () => {
    const start = new Date(invitation.schedule.event_date);
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const url = new URL("https://calendar.google.com/calendar/render");
    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", invitation.title);
    url.searchParams.set("dates", `${fmt(start)}/${fmt(end)}`);
    url.searchParams.set(
      "location",
      `${invitation.schedule.resepsi.location}, ${invitation.schedule.resepsi.address}`
    );
    url.searchParams.set(
      "details",
      `Undangan Pernikahan ${invitation.couple.bride.full_name} & ${invitation.couple.groom.full_name}`
    );
    return url.toString();
  };

  const heroImage = resolveMediaUrl(invitation.media.hero_image_url);

  return (
    <section
      id="home"
      className={`relative overflow-hidden px-5 py-16 sm:py-24 text-center ${tokens.bgPage}`}
    >
      {heroImage && (
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
      )}
      <CulturalBackdropPattern
        cultureKey={tokens.cultureKey}
        color={tokens.accentHex}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mx-auto mb-5 flex items-center justify-center gap-3">
          {tokens.cultureKey === "sunda" ? (
            <>
              <KujangSvg
                className="w-8 h-12 animate-kujang-sway"
                color={tokens.accentHex}
              />
              <SigerSundaSvg className="w-24 h-18" color={tokens.accentHex} />
              <KujangSvg
                flip
                className="w-8 h-12 animate-kujang-sway"
                color={tokens.accentHex}
              />
            </>
          ) : tokens.cultureKey === "bali" ? (
            <CandiBentarBaliSvg
              className="w-28 h-22 animate-float-slow"
              color={tokens.accentHex}
            />
          ) : (
            <>
              <KerisJawaSvg
                className="w-8 h-16 animate-wayang-sway"
                color={tokens.accentHex}
                showScabbard={false}
              />
              <GununganWayangSvg
                className="w-16 h-24 animate-float-slow"
                color={tokens.accentHex}
              />
              <KerisJawaSvg
                flip
                className="w-8 h-16 animate-wayang-sway"
                color={tokens.accentHex}
                showScabbard={false}
              />
            </>
          )}
        </div>

        <p
          className="text-xs uppercase tracking-[0.28em] font-medium"
          style={{ color: tokens.accentHex }}
        >
          {tokens.label}
        </p>

        <h2
          className={`mt-3 text-4xl sm:text-6xl leading-tight ${tokens.displayFontClass} ${tokens.textPrimary}`}
        >
          {invitation.couple.bride.nickname}{" "}
          <span style={{ color: tokens.accentHex }}>&amp;</span>{" "}
          {invitation.couple.groom.nickname}
        </h2>

        <p className={`mt-3 text-sm sm:text-base tracking-wide ${tokens.textMuted}`}>
          {invitation.schedule.resepsi.date_label}
        </p>

        <div className="mt-6">
          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition active:scale-[0.98] ${tokens.buttonClass}`}
          >
            <CalendarPlus className="h-4 w-4" />
            Save to Calendar
          </a>
        </div>

        {invitation.copy.quote_text && (
          <blockquote
            className={`mt-10 rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} px-6 py-7 sm:px-8 text-sm sm:text-base leading-relaxed italic backdrop-blur-sm shadow-lg ${tokens.textMuted}`}
          >
            <p>&ldquo;{invitation.copy.quote_text}&rdquo;</p>
            {invitation.copy.quote_source && (
              <footer
                className="mt-3 not-italic text-xs font-semibold tracking-wider uppercase"
                style={{ color: tokens.accentHex }}
              >
                ({invitation.copy.quote_source})
              </footer>
            )}
          </blockquote>
        )}
      </div>
    </section>
  );
}
