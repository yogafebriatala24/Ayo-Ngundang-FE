import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import type { EventDetail } from "@/types/invitation";
import type { CulturalVisualTokens } from "@/lib/api";

export function EventScheduleCard({
  title,
  event,
  tokens,
}: {
  title: string;
  event: EventDetail;
  tokens: CulturalVisualTokens;
}) {
  return (
    <div
      className={`rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} p-6 sm:p-8 text-center backdrop-blur-sm shadow-xl flex flex-col justify-between`}
    >
      <div>
        <h3
          className={`text-2xl sm:text-3xl ${tokens.displayFontClass}`}
          style={{ color: tokens.accentHex }}
        >
          {title}
        </h3>

        <div className="mt-5 space-y-2.5 text-sm">
          <p className={`flex items-center justify-center gap-2 font-medium ${tokens.textPrimary}`}>
            <Calendar className="h-4 w-4" style={{ color: tokens.accentHex }} />
            <span>{event.date_label}</span>
          </p>
          <p className={`flex items-center justify-center gap-2 ${tokens.textMuted}`}>
            <Clock className="h-4 w-4" style={{ color: tokens.accentHex }} />
            <span>{event.time_label}</span>
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10">
          <p
            className="text-xs uppercase tracking-widest mb-1"
            style={{ color: tokens.accentHex }}
          >
            Lokasi Acara
          </p>
          <p className={`font-semibold text-base ${tokens.textPrimary}`}>
            {event.location}
          </p>
          <p className={`mt-1 text-xs sm:text-sm leading-relaxed ${tokens.textMuted}`}>
            {event.address}
          </p>
        </div>
      </div>

      {event.maps_url && (
        <div className="mt-6">
          <a
            href={event.maps_url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition active:scale-[0.98] ${tokens.outlineButtonClass}`}
          >
            <MapPin className="h-3.5 w-3.5" />
            Google Maps Lokasi
          </a>
        </div>
      )}
    </div>
  );
}
