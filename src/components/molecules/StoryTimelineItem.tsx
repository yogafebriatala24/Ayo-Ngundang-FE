import React from "react";
import type { StoryItem } from "@/types/invitation";
import { resolveMediaUrl, type CulturalVisualTokens } from "@/lib/api";

export function StoryTimelineItem({
  story,
  index,
  tokens,
}: {
  story: StoryItem;
  index: number;
  tokens: CulturalVisualTokens;
}) {
  const imgSrc = resolveMediaUrl(story.image_url) || "/images/demo-story-1.svg";

  return (
    <div
      className={`rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} p-5 sm:p-6 grid sm:grid-cols-12 gap-5 items-center shadow-lg`}
    >
      <div className={`sm:col-span-5 ${index % 2 === 1 ? "sm:order-2" : ""}`}>
        <div className="overflow-hidden rounded-2xl border border-white/10 aspect-[4/3] bg-black/25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={story.title}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className={`sm:col-span-7 ${index % 2 === 1 ? "sm:order-1" : ""}`}>
        <span
          className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold border mb-2"
          style={{
            borderColor: `${tokens.accentHex}55`,
            color: tokens.accentHex,
          }}
        >
          {story.year}
        </span>
        <h3 className={`text-2xl ${tokens.displayFontClass} ${tokens.textPrimary}`}>
          {story.title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${tokens.textMuted}`}>
          {story.description}
        </p>
      </div>
    </div>
  );
}
