export type Review = {
  name: string;
  rating: number;
  text: string;
  date?: string;
  source: "Google" | "Facebook" | "Direct";
  /** Featured longer reviews can span 2 columns on tablet for balanced grids. */
  featured?: boolean;
};

/** Overall Google Business rating summary (includes star-only ratings). */
export const reviewSummary = {
  averageRating: 5.0,
  totalCount: 4,
  source: "Google" as const,
};

/** Real, verified Google Business Profile reviews (original English text). */
export const reviews: Review[] = [
  {
    name: "Jorge Ramirez",
    rating: 5,
    text: "Service is professional and easy to work with. Call Majestic Cleaning Services to bring back your carpet to life!",
    date: "July 2026",
    source: "Google",
  },
  {
    name: "Cintia McMullen",
    rating: 5,
    text: "I 100% recommend Majestic Cleaning Services. Nadia was very kind in trying to fit my last-minute request for a home carpet cleaning into her schedule, and her husband Inacio did a great job—he made the carpet look brand new. I have two dogs, so there were some stains I thought wouldn't come out, but the entire carpet ended up super clean. Muchas gracias!!",
    date: "July 2026",
    source: "Google",
    featured: true,
  },
  {
    name: "Ana Beatriz Da Silva",
    rating: 5,
    text: "Trustworthy and hardworking people!!! 10/10",
    date: "July 2026",
    source: "Google",
  },
];
