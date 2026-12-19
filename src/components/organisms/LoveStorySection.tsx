import React from "react";
import type { InvitationData } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";
import { SectionHeading } from "../atoms/SectionHeading";
import { StoryTimelineItem } from "../molecules/StoryTimelineItem";

export function LoveStorySection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  if (!invitation.stories || invitation.stories.length === 0) return null;

  return (
    <section
      id="lovestory"
      className={`relative px-5 py-16 sm:py-20 ${tokens.bgSectionAlt}`}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Perjalanan Cinta"
          title="Our Story"
          subtitle="Setiap langkah kecil mempertemukan dua hati hingga tiba pada ikatan suci pernikahan."
          tokens={tokens}
        />

        <div className="mt-10 space-y-6">
          {invitation.stories.map((story, idx) => (
            <StoryTimelineItem
              key={`${story.year}-${idx}`}
              story={story}
              index={idx}
              tokens={tokens}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
