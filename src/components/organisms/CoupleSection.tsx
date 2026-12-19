import React from "react";
import type { InvitationData } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";
import { WayangRamaShintaSvg } from "../atoms/CulturalOrnament";
import { SectionHeading } from "../atoms/SectionHeading";
import { CoupleCard } from "../molecules/CoupleCard";

export function CoupleSection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  const eyebrow =
    tokens.cultureKey === "sunda"
      ? "Sampurasun, Wilujeng Sumping"
      : tokens.cultureKey === "bali"
        ? "Om Swastyastu"
        : "Assalamualaikum Wr. Wb.";

  return (
    <section
      id="catin"
      className={`relative px-5 py-16 sm:py-20 ${tokens.bgSectionAlt}`}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow={eyebrow}
          title="Mempelai Berbahagia"
          subtitle={
            invitation.copy.opening_greeting ||
            "Dengan memohon Rahmat dan Ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir dalam pernikahan kami."
          }
          tokens={tokens}
        />

        {tokens.cultureKey === "jawa" && (
          <div className="mt-8 flex justify-center">
            <WayangRamaShintaSvg
              className="w-40 h-48 sm:w-48 sm:h-56 animate-float-slow"
              color={tokens.accentHex}
            />
          </div>
        )}

        <div className="mt-10 grid md:grid-cols-2 gap-6 items-stretch">
          <CoupleCard
            person={invitation.couple.bride}
            roleLabel="Mempelai Wanita"
            tokens={tokens}
          />
          <CoupleCard
            person={invitation.couple.groom}
            roleLabel="Mempelai Pria"
            tokens={tokens}
          />
        </div>
      </div>
    </section>
  );
}
