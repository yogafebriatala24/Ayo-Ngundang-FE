"use client";

import React from "react";
import { MailOpen } from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { resolveMediaUrl, type CulturalVisualTokens } from "@/lib/api";
import {
  CandiBentarBaliSvg,
  CulturalBackdropPattern,
  GununganWayangSvg,
  JepunBaliSvg,
  KerisJawaSvg,
  KujangSvg,
  SigerSundaSvg,
} from "../atoms/CulturalOrnament";
import { GoldButton } from "../atoms/GoldButton";

interface CoverGateProps {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
  isOpen: boolean;
  onOpen: () => void;
}

export function CoverGate({
  invitation,
  tokens,
  isOpen,
  onOpen,
}: CoverGateProps) {
  if (isOpen) return null;

  const guestDisplay = invitation.guest_name || "Tamu Undangan";
  const coverImage = resolveMediaUrl(invitation.media.cover_image_url);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-5 py-10 ${tokens.bgPage}`}
    >
      {coverImage && (
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${coverImage})` }}
        />
      )}
      <CulturalBackdropPattern
        cultureKey={tokens.cultureKey}
        color={tokens.accentHex}
      />

      {/* Ambient Animated Side Ornaments per Culture */}
      {tokens.cultureKey === "jawa" && (
        <>
          <KerisJawaSvg
            className="pointer-events-none fixed left-2 bottom-4 w-24 h-40 opacity-30 sm:w-32 sm:h-52 animate-wayang-sway"
            color={tokens.accentHex}
          />
          <KerisJawaSvg
            flip
            className="pointer-events-none fixed right-2 bottom-4 w-24 h-40 opacity-30 sm:w-32 sm:h-52 animate-wayang-sway"
            color={tokens.accentHex}
          />
        </>
      )}

      {tokens.cultureKey === "sunda" && (
        <>
          <KujangSvg
            className="pointer-events-none fixed left-3 bottom-6 w-20 h-32 opacity-35 sm:w-28 sm:h-44 animate-kujang-sway"
            color={tokens.accentHex}
          />
          <KujangSvg
            flip
            className="pointer-events-none fixed right-3 bottom-6 w-20 h-32 opacity-35 sm:w-28 sm:h-44 animate-kujang-sway"
            color={tokens.accentHex}
          />
        </>
      )}

      {tokens.cultureKey === "bali" && (
        <>
          <JepunBaliSvg
            className="pointer-events-none fixed left-4 bottom-8 w-20 h-20 opacity-35 sm:w-28 sm:h-28 animate-bali-sway"
            color={tokens.accentHex}
          />
          <JepunBaliSvg
            className="pointer-events-none fixed right-4 bottom-8 w-20 h-20 opacity-35 sm:w-28 sm:h-28 animate-bali-sway"
            color={tokens.accentHex}
          />
        </>
      )}

      <div
        className={`relative z-10 w-full max-w-md rounded-[2rem] border ${tokens.borderColor} ${tokens.bgCard} p-8 sm:p-10 text-center backdrop-blur-md shadow-2xl animate-fade-up`}
      >
        <div className="mx-auto mb-5 flex items-center justify-center gap-3">
          {tokens.cultureKey === "sunda" ? (
            <>
              <KujangSvg
                className="w-9 h-14 animate-kujang-sway"
                color={tokens.accentHex}
              />
              <SigerSundaSvg
                className="w-28 h-20 animate-float-slow"
                color={tokens.accentHex}
              />
              <KujangSvg
                flip
                className="w-9 h-14 animate-kujang-sway"
                color={tokens.accentHex}
              />
            </>
          ) : tokens.cultureKey === "bali" ? (
            <CandiBentarBaliSvg
              className="w-32 h-24 animate-float-slow"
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
                className="w-20 h-28 animate-float-slow"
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
          {tokens.cultureKey === "sunda"
            ? "Walimatul Ursy"
            : tokens.cultureKey === "bali"
              ? "Upacara Pawiwahan"
              : "The Wedding Of"}
        </p>

        <h1
          className={`mt-3 text-4xl sm:text-5xl leading-tight ${tokens.displayFontClass} ${tokens.textPrimary}`}
        >
          {invitation.couple.bride.nickname}{" "}
          <span style={{ color: tokens.accentHex }}>&amp;</span>{" "}
          {invitation.couple.groom.nickname}
        </h1>

        <p className={`mt-2 text-xs tracking-wider ${tokens.textMuted}`}>
          {invitation.schedule.resepsi.date_label}
        </p>

        <div className="mt-7 rounded-2xl border border-white/15 bg-black/25 px-5 py-4">
          <p className={`text-xs ${tokens.textMuted}`}>
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p
            className="mt-1.5 text-lg font-semibold tracking-wide"
            style={{ color: tokens.accentHex }}
          >
            {guestDisplay}
          </p>
          <p className="mt-2 text-[11px] text-white/55">
            *Mohon maaf apabila ada kesalahan penulisan nama dan gelar
          </p>
        </div>

        <div className="mt-7">
          <GoldButton onClick={onOpen} className={tokens.buttonClass}>
            <MailOpen className="h-4 w-4" />
            Buka Undangan
          </GoldButton>
        </div>
      </div>
    </div>
  );
}
