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
  /** Set via VITE_SITE_URL once the domain is confirmed; canonical/og:url stay relative until configured. */
  siteUrl: (import.meta.env?.["VITE_SITE_URL"] as string | undefined)?.replace(/\/+$/, "") || null,
  intendedDomain: "majesticcleaningatl.com",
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
    "The same dedication to quality you know and trust, now with professional carpet and upholstery cleaning services.",
} as const;
