"use client";

import React, { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";
import { SectionHeading } from "../atoms/SectionHeading";
import { BankGiftCard } from "../molecules/BankGiftCard";

export function WeddingGiftSection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  const [copiedAddr, setCopiedAddr] = useState(false);

  const accounts = invitation.gift.accounts || [];
  const address = invitation.gift.address;
  const hasAddress = Boolean(address?.address);

  if (accounts.length === 0 && !hasAddress) return null;

  const copyAddress = () => {
    if (!address?.address) return;
    void navigator.clipboard.writeText(
      `${address.recipient_name || ""} - ${address.address}`
    );
    setCopiedAddr(true);
    window.setTimeout(() => setCopiedAddr(false), 1800);
  };

  return (
    <section
      id="gift"
      className={`relative px-5 py-16 sm:py-20 ${tokens.bgSectionAlt}`}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Tanda Kasih"
          title="Wedding Gift"
          subtitle="Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya melalui tautan berikut."
          tokens={tokens}
        />

        {accounts.length > 0 && (
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {accounts.map((acc, idx) => (
              <BankGiftCard
                key={`${acc.bank}-${idx}`}
                account={acc}
                tokens={tokens}
              />
            ))}
          </div>
        )}

        {hasAddress && address && (
          <div
            className={`mt-6 rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} p-6 text-center backdrop-blur-sm`}
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: tokens.accentHex }}>
              <Gift className="h-4 w-4" />
              Kirim Hadiah Fisik
            </div>
            {address.recipient_name && (
              <p className={`font-semibold text-base ${tokens.textPrimary}`}>
                {address.recipient_name}{" "}
                {address.phone ? `(${address.phone})` : ""}
              </p>
            )}
            <p className={`mt-1 text-sm max-w-lg mx-auto ${tokens.textMuted}`}>
              {address.address}
            </p>
            <button
              type="button"
              onClick={copyAddress}
              className={`mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition active:scale-[0.98] ${tokens.outlineButtonClass}`}
            >
              {copiedAddr ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedAddr ? "Alamat Tersalin" : "Salin Alamat"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
