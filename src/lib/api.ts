import type {
  InvitationData,
  InvitationListItem,
  ThemeSummary,
} from "@/types/invitation";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export const DASHBOARD_BASE_URL =
  process.env.NEXT_PUBLIC_DASHBOARD_URL || "http://127.0.0.1:8000";

export function resolveMediaUrl(url?: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("/storage/")) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

export interface CulturalVisualTokens {
  cultureKey: "jawa" | "sunda" | "bali";
  label: string;
  bgPage: string;
  bgSectionAlt: string;
  bgCard: string;
  bgCardAlt: string;
  borderColor: string;
  textPrimary: string;
  textMuted: string;
  accentHex: string;
  accentSoft: string;
  primaryHex: string;
  buttonClass: string;
  outlineButtonClass: string;
  displayFontClass: string;
  bodyFontClass: string;
}

export function getThemeTokens(themeSlug: string): CulturalVisualTokens {
  if (themeSlug === "sundanese-emerald") {
    return {
      cultureKey: "sunda",
      label: "Adat Sunda — Sundanese Emerald",
      bgPage: "bg-[#061D17]",
      bgSectionAlt: "bg-[#0A2B22]",
      bgCard: "bg-[#0D382C]/90",
      bgCardAlt: "bg-[#08251D]/95",
      borderColor: "border-[#D9B45B]/30",
      textPrimary: "text-[#FAF6EE]",
      textMuted: "text-[#D7E2DC]",
      accentHex: "#D9B45B",
      accentSoft: "bg-[#D9B45B]/15 text-[#F2D785] border-[#D9B45B]/35",
      primaryHex: "#0D3B2E",
      buttonClass:
        "bg-[#D9B45B] hover:bg-[#E8C872] text-[#07241C] font-semibold shadow-lg shadow-black/25",
      outlineButtonClass:
        "border border-[#D9B45B]/60 hover:bg-[#D9B45B]/15 text-[#F2D785]",
      displayFontClass: "font-sunda",
      bodyFontClass: "font-alice",
    };
  }

  if (themeSlug === "balinese-agung") {
    return {
      cultureKey: "bali",
      label: "Adat Bali — Balinese Agung",
      bgPage: "bg-[#1A0905]",
      bgSectionAlt: "bg-[#290F09]",
      bgCard: "bg-[#4A180D]/90",
      bgCardAlt: "bg-[#2E1009]/95",
      borderColor: "border-[#E6B84D]/35",
      textPrimary: "text-[#FBF4E4]",
      textMuted: "text-[#E8D4B8]",
      accentHex: "#E6B84D",
      accentSoft: "bg-[#E6B84D]/15 text-[#F5D27A] border-[#E6B84D]/35",
      primaryHex: "#4A180D",
      buttonClass:
        "bg-[#E6B84D] hover:bg-[#F2CA6B] text-[#1A0905] font-semibold shadow-lg shadow-black/30",
      outlineButtonClass:
        "border border-[#E6B84D]/60 hover:bg-[#E6B84D]/15 text-[#F5D27A]",
      displayFontClass: "font-bali",
      bodyFontClass: "font-alice",
    };
  }

  return {
    cultureKey: "jawa",
    label: "Adat Jawa — Javanese Crimson",
    bgPage: "bg-[#240404]",
    bgSectionAlt: "bg-[#3A0707]",
    bgCard: "bg-[#4D0B0B]/90",
    bgCardAlt: "bg-[#320606]/95",
    borderColor: "border-[#E3BE67]/30",
    textPrimary: "text-[#FFF8EE]",
    textMuted: "text-[#EBD8C3]",
    accentHex: "#E3BE67",
    accentSoft: "bg-[#E3BE67]/15 text-[#F3D58D] border-[#E3BE67]/35",
    primaryHex: "#700101",
    buttonClass:
      "bg-[#E3BE67] hover:bg-[#F0CE7B] text-[#2B0404] font-semibold shadow-lg shadow-black/30",
    outlineButtonClass:
      "border border-[#E3BE67]/60 hover:bg-[#E3BE67]/15 text-[#F3D58D]",
    displayFontClass: "font-jawa",
    bodyFontClass: "font-alice",
  };
}

export async function fetchThemes(): Promise<ThemeSummary[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/themes`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function fetchPublishedInvitations(): Promise<
  InvitationListItem[]
> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/invitations`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function fetchInvitationBySlug(
  slug: string,
  guest?: string
): Promise<InvitationData | null> {
  try {
    const url = new URL(`${API_BASE_URL}/api/v1/invitations/${slug}`);
    if (guest) {
      url.searchParams.set("guest", guest);
    }
    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export async function submitRsvp(
  slug: string,
  payload: {
    guest_name: string;
    attendance: "hadir" | "tidak_hadir";
    guest_count: number;
    message?: string;
  }
) {
  const res = await fetch(`${API_BASE_URL}/api/v1/invitations/${slug}/rsvp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Gagal mengirim konfirmasi RSVP.");
  }
  return data;
}

export async function submitWish(
  slug: string,
  payload: { guest_name: string; message: string }
) {
  const res = await fetch(`${API_BASE_URL}/api/v1/invitations/${slug}/wishes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Gagal mengirim ucapan.");
  }
  return data;
}
