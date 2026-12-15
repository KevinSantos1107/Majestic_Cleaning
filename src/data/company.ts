export const company = {
  name: "Majestic Cleaning Services",
  shortName: "Majestic",
  slogan: "Professional Cleaning You Can Trust.",
  city: "Atlanta",
  region: "GA",
  /** SMS-only number. Never use tel: links. */
  smsNumber: "+17548013638",
  smsDisplay: "+1 754-801-3638",
  /** Update to the official @majesticcleaningatl.com address once created. */
  contactEmail: "Majestic.cleaning.nadia@gmail.com",
  smsMessage:
    "Hello! I would like to request a free cleaning estimate from Majestic Cleaning Services.",
  /** Set via VITE_SITE_URL once the domain is confirmed; falls back to intendedDomain for canonical/OG URLs. */
  siteUrl: (import.meta.env?.["VITE_SITE_URL"] as string | undefined)?.replace(/\/+$/, "") || null,
  intendedDomain: "majesticcleaningatl.com",
  /** Coordinates extracted from the official Google Business Profile Maps URL. */
  geo: {
    latitude: 33.9803329,
    longitude: -84.4798534,
  },
  /** CLIENTE: confirmar ano exato de fundação (ex.: "2020") e horário de atendimento para JSON-LD. */
  foundingDate: null as string | null,
  openingHours: null as
    | readonly {
        dayOfWeek: readonly string[];
        opens: string;
        closes: string;
      }[]
    | null,
  yearsExperience: 6,
  credibility: [
    "6 Years of Professional Cleaning Experience",
    "Established Cleaning Company",
    "Professional-Grade Equipment",
    "Attention to Detail",
    "Reliable & Personalized Service",
  ],
  expansionTitle: "Six Years of Trusted Cleaning. Now Offering Even More.",
  expansionText:
    "The same dedication to quality you know and trust, now with professional carpet, upholstery, and commercial cleaning services.",
} as const;
