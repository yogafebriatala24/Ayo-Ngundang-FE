"use client";

import React, { useState } from "react";
import { Check, Copy, CreditCard } from "lucide-react";
import type { GiftAccount } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";

export function BankGiftCard({
  account,
  tokens,
}: {
  account: GiftAccount;
  tokens: CulturalVisualTokens;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard.writeText(account.account_number);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`rounded-2xl border ${tokens.borderColor} ${tokens.bgCardAlt} p-6 text-left shadow-xl relative overflow-hidden`}
    >
      <div className="flex items-center justify-between mb-6">
        <span
          className="px-3 py-1 rounded-full text-xs font-bold tracking-wider border"
          style={{
            borderColor: `${tokens.accentHex}55`,
            color: tokens.accentHex,
          }}
        >
          {account.bank}
        </span>
        <CreditCard className="h-6 w-6 opacity-70" style={{ color: tokens.accentHex }} />
      </div>

      <p className="font-mono text-xl sm:text-2xl tracking-wider text-white">
        {account.account_number}
      </p>
      <p className={`mt-1 text-sm ${tokens.textMuted}`}>
        a.n. {account.account_name}
      </p>

      <button
        type="button"
        onClick={handleCopy}
        className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition active:scale-[0.98] ${tokens.buttonClass}`}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Nomor Tersalin" : "Salin No. Rekening"}
      </button>
    </div>
  );
}
