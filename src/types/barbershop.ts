export type DayOfWeek =
  | "segunda"
  | "terca"
  | "quarta"
  | "quinta"
  | "sexta"
  | "sabado"
  | "domingo";

export interface BusinessHours {
  day: DayOfWeek;
  label: string;
  open: string | null;
  close: string | null;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  durationMinutes: number;
  category: "cabelo" | "barba" | "combo" | "outros";
  popular?: boolean;
}

export interface BarberProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  avatarUrl: string;
  availableDays: DayOfWeek[];
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl: string;
  heroImageUrl: string;
}

export interface ContactInfo {
  phoneDisplay: string;
  whatsappNumber: string;
  instagramHandle?: string;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    mapsUrl?: string;
  };
}

export interface BarbershopConfig {
  id: string;
  name: string;
  slogan: string;
  currency: "BRL";
  locale: "pt-BR";
  theme: ThemeConfig;
  contact: ContactInfo;
  businessHours: BusinessHours[];
  services: ServiceItem[];
  barbers: BarberProfile[];
  policies: {
    cancellationNoticeHours: number;
    acceptsWalkIns: boolean;
  };
}
