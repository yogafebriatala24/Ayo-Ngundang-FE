"use client";

import React from "react";
import {
  CalendarCheck,
  Gift,
  Heart,
  Home,
  Images,
  MessageSquareHeart,
  Users,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home", Icon: Home },
  { id: "catin", label: "Mempelai", Icon: Users },
  { id: "std", label: "Acara", Icon: CalendarCheck },
  { id: "lovestory", label: "Kisah", Icon: Heart },
  { id: "gallery", label: "Galeri", Icon: Images },
  { id: "gift", label: "Gift", Icon: Gift },
  { id: "wishes", label: "Ucapan", Icon: MessageSquareHeart },
];

export function FloatingNav({
  accentHex,
  visible,
}: {
  accentHex: string;
  visible: boolean;
}) {
  if (!visible) return null;

  return (
    <nav
      aria-label="Navigasi bagian undangan"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 rounded-full border bg-black/75 px-2.5 py-2 backdrop-blur-md shadow-2xl"
      style={{ borderColor: `${accentHex}55` }}
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          title={label}
          className="flex flex-col items-center justify-center rounded-full px-2.5 py-1.5 text-[10px] text-stone-200 transition hover:bg-white/10"
        >
          <Icon className="h-4 w-4" style={{ color: accentHex }} />
          <span className="hidden sm:block mt-0.5 text-[10px] opacity-85">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
