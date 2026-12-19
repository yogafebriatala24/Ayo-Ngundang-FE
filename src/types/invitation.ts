export type CulturalThemeSlug =
  | "javanese-crimson"
  | "sundanese-emerald"
  | "balinese-agung"
  | string;

export interface ThemeSummary {
  id?: number;
  slug: CulturalThemeSlug;
  name: string;
  culture: string;
  tagline?: string;
  description?: string;
  price?: number;
  primary_color: string;
  accent_color: string;
  ornament_key: "wayang-gunungan" | "siger-kujang" | "candi-bali" | string;
}

export interface CouplePerson {
  nickname: string;
  full_name: string;
  parents: string;
  photo_url?: string | null;
}

export interface EventDetail {
  date_label: string;
  time_label: string;
  location: string;
  address: string;
  maps_url?: string | null;
}

export interface StoryItem {
  year: string;
  title: string;
  description: string;
  image_url?: string | null;
}

export interface GiftAccount {
  bank: string;
  account_number: string;
  account_name: string;
}

export interface GiftAddress {
  recipient_name?: string;
  phone?: string;
  address?: string;
}

export interface WishItem {
  id: number;
  guest_name: string;
  message: string;
  created_at: string;
}

export interface InvitationData {
  id: number;
  slug: string;
  title: string;
  guest_name: string | null;
  theme: ThemeSummary;
  couple: {
    bride: CouplePerson;
    groom: CouplePerson;
  };
  media: {
    cover_image_url?: string | null;
    hero_image_url?: string | null;
    music_title?: string | null;
    music_url?: string | null;
  };
  copy: {
    quote_text?: string | null;
    quote_source?: string | null;
    opening_greeting?: string | null;
    closing_greeting?: string | null;
  };
  schedule: {
    event_date: string;
    akad: EventDetail;
    resepsi: EventDetail;
  };
  stories: StoryItem[];
  gallery: string[];
  gift: {
    accounts: GiftAccount[];
    address: GiftAddress | null;
  };
  rsvp_summary: {
    attending_count: number;
    attending_guests: number;
    not_attending_count: number;
  };
  wishes: WishItem[];
}

export interface InvitationListItem {
  slug: string;
  title: string;
  bride_nickname: string;
  groom_nickname: string;
  event_date: string;
  resepsi_date_label: string;
  resepsi_location: string;
  theme: ThemeSummary;
}
