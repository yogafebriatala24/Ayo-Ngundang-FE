"use client";

import React, { useEffect, useState } from "react";
import type { InvitationData } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";
import { CountdownBox } from "../atoms/CountdownBox";
import { SectionHeading } from "../atoms/SectionHeading";
import { EventScheduleCard } from "../molecules/EventScheduleCard";

function computeRemaining(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownEventSection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () =>
      setTimeLeft(computeRemaining(invitation.schedule.event_date));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [invitation.schedule.event_date]);

  return (
    <section id="std" className={`relative px-5 py-16 sm:py-20 ${tokens.bgPage}`}>
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Save The Date"
          title="Rangkaian Acara"
          subtitle="Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu."
          tokens={tokens}
        />

        <div className="mt-8 mx-auto max-w-lg grid grid-cols-4 gap-3">
          <CountdownBox value={timeLeft.days} label="Hari" tokens={tokens} />
          <CountdownBox value={timeLeft.hours} label="Jam" tokens={tokens} />
          <CountdownBox value={timeLeft.minutes} label="Menit" tokens={tokens} />
          <CountdownBox value={timeLeft.seconds} label="Detik" tokens={tokens} />
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <EventScheduleCard
            title="Akad Nikah"
            event={invitation.schedule.akad}
            tokens={tokens}
          />
          <EventScheduleCard
            title="Resepsi"
            event={invitation.schedule.resepsi}
            tokens={tokens}
          />
        </div>
      </div>
    </section>
  );
}
