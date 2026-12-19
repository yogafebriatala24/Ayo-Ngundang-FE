"use client";

import React, { useState } from "react";
import type { InvitationData } from "@/types/invitation";
import { getThemeTokens } from "@/lib/api";
import { FloatingNav } from "../molecules/FloatingNav";
import { MusicFloatingButton } from "../molecules/MusicFloatingButton";
import { ClosingSection } from "../organisms/ClosingSection";
import { CountdownEventSection } from "../organisms/CountdownEventSection";
import { CoupleSection } from "../organisms/CoupleSection";
import { CoverGate } from "../organisms/CoverGate";
import { GallerySection } from "../organisms/GallerySection";
import { HeroSection } from "../organisms/HeroSection";
import { LoveStorySection } from "../organisms/LoveStorySection";
import { RsvpAndWishesSection } from "../organisms/RsvpAndWishesSection";
import { WeddingGiftSection } from "../organisms/WeddingGiftSection";

export function InvitationTemplate({
  invitation,
}: {
  invitation: InvitationData;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [autoPlayTrigger, setAutoPlayTrigger] = useState(false);
  const tokens = getThemeTokens(invitation.theme.slug);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setAutoPlayTrigger(true);
  };

  return (
    <div className={`min-h-screen ${tokens.bgPage} ${tokens.bodyFontClass}`}>
      <CoverGate
        invitation={invitation}
        tokens={tokens}
        isOpen={isOpen}
        onOpen={handleOpenInvitation}
      />

      <main className={isOpen ? "block" : "h-screen overflow-hidden"}>
        <HeroSection invitation={invitation} tokens={tokens} />
        <CoupleSection invitation={invitation} tokens={tokens} />
        <CountdownEventSection invitation={invitation} tokens={tokens} />
        <LoveStorySection invitation={invitation} tokens={tokens} />
        <GallerySection invitation={invitation} tokens={tokens} />
        <WeddingGiftSection invitation={invitation} tokens={tokens} />
        <RsvpAndWishesSection invitation={invitation} tokens={tokens} />
        <ClosingSection invitation={invitation} tokens={tokens} />
      </main>

      <MusicFloatingButton
        musicUrl={invitation.media.music_url}
        musicTitle={invitation.media.music_title}
        cultureKey={tokens.cultureKey}
        accentHex={tokens.accentHex}
        isOpen={isOpen}
        autoPlayTrigger={autoPlayTrigger}
      />

      <FloatingNav accentHex={tokens.accentHex} visible={isOpen} />
    </div>
  );
}
