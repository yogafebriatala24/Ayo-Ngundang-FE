"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { resolveMediaUrl, type CulturalVisualTokens } from "@/lib/api";
import { SectionHeading } from "../atoms/SectionHeading";

export function GallerySection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const photos = (invitation.gallery || [])
    .map((u) => resolveMediaUrl(u))
    .filter((u): u is string => Boolean(u));

  if (photos.length === 0) return null;

  return (
    <section
      id="gallery"
      className={`relative px-5 py-16 sm:py-20 ${tokens.bgPage}`}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Momen Bahagia"
          title="Our Gallery"
          subtitle="Potret kenangan menjelang hari istimewa."
          tokens={tokens}
        />

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {photos.map((url, idx) => (
            <button
              key={`${url}-${idx}`}
              type="button"
              onClick={() => setActivePhoto(url)}
              className={`group overflow-hidden rounded-2xl border ${tokens.borderColor} bg-black/30 aspect-[3/4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Galeri ${idx + 1}`}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActivePhoto(null)}
        >
          <button
            type="button"
            aria-label="Tutup foto"
            className="absolute top-5 right-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setActivePhoto(null)}
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activePhoto}
            alt="Pratinjau galeri"
            className="max-h-[85vh] max-w-full rounded-2xl border border-white/15 object-contain"
          />
        </div>
      )}
    </section>
  );
}
