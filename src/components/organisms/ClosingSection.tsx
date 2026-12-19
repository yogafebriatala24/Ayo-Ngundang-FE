import React from "react";
import type { InvitationData } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";
import {
  CandiBentarBaliSvg,
  GununganWayangSvg,
  KerisJawaSvg,
  KujangSvg,
  SigerSundaSvg,
} from "../atoms/CulturalOrnament";

export function ClosingSection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  return (
    <footer
      className={`relative px-5 pt-16 pb-28 text-center ${tokens.bgSectionAlt}`}
    >
      <div className="mx-auto max-w-xl">
        <div className="mx-auto mb-5 flex items-center justify-center gap-3">
          {tokens.cultureKey === "sunda" ? (
            <>
              <KujangSvg
                className="w-7 h-11 animate-kujang-sway"
                color={tokens.accentHex}
              />
              <SigerSundaSvg className="w-20 h-16" color={tokens.accentHex} />
              <KujangSvg
                flip
                className="w-7 h-11 animate-kujang-sway"
                color={tokens.accentHex}
              />
            </>
          ) : tokens.cultureKey === "bali" ? (
            <CandiBentarBaliSvg
              className="w-24 h-20 animate-float-slow"
              color={tokens.accentHex}
            />
          ) : (
            <>
              <KerisJawaSvg
                className="w-7 h-14 animate-wayang-sway"
                color={tokens.accentHex}
                showScabbard={false}
              />
              <GununganWayangSvg
                className="w-16 h-24 animate-float-slow"
                color={tokens.accentHex}
              />
              <KerisJawaSvg
                flip
                className="w-7 h-14 animate-wayang-sway"
                color={tokens.accentHex}
                showScabbard={false}
              />
            </>
          )}
        </div>

        <p className={`text-sm sm:text-base leading-relaxed ${tokens.textMuted}`}>
          {invitation.copy.closing_greeting ||
            "Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i sekalian, kami mengucapkan terima kasih."}
        </p>

        <p
          className="mt-6 text-xs uppercase tracking-[0.25em]"
          style={{ color: tokens.accentHex }}
        >
          Kami yang berbahagia
        </p>

        <h3
          className={`mt-2 text-3xl sm:text-4xl ${tokens.displayFontClass} ${tokens.textPrimary}`}
        >
          {invitation.couple.bride.nickname}{" "}
          <span style={{ color: tokens.accentHex }}>&amp;</span>{" "}
          {invitation.couple.groom.nickname}
        </h3>

        <p className="mt-10 text-[11px] text-white/40">
          Ayo Ngundang · Tema {invitation.theme.name}
        </p>
      </div>
    </footer>
  );
}
