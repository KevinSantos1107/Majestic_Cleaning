import type { FaqItem } from "./faq";

export type Service = {
  slug: string;
  name: string;
  isNew?: boolean;
  icon: "sofa" | "layers" | "home" | "sparkles" | "truck" | "hardhat" | "building";
  image: string;
  short: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  included: string[];
  benefits: string[];
  faqs: FaqItem[];
  related: string[];
  /** true until the client sends the official copy for this page */
  provisional: boolean;
};

export const services: Service[] = [
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    isNew: true,
    icon: "layers",
    image: "/images/services/carpet-cleaning.jpg",
    short:
      "Refresh high-traffic rooms and bring tired carpets back to life with professional-grade equipment.",
    h1: "Carpet Cleaning in Atlanta, GA",
    metaTitle: "Carpet Cleaning Atlanta GA | Majestic Cleaning Services",
    metaDescription:
      "Professional carpet cleaning in Atlanta, GA from a cleaning company with 6 years of experience. Text us for a free estimate.",
    intro:
      "Carpets hold on to everyday dust, foot traffic and spills. Our carpet cleaning service brings the same attention to detail our clients have trusted for six years to the floors you live on every day.",
    included: [
      "Inspection of the carpeted areas before cleaning",
      "Treatment of visible spots and high-traffic lanes",
      "Cleaning with professional-grade equipment",
      "Final walkthrough of the cleaned rooms",
    ],
    benefits: [
      "Fresher-looking rooms",
      "Helps extend the look of your carpet",
      "Ideal before guests, holidays or a move",
    ],
    faqs: [
      {
        q: "How many rooms can you clean in one visit?",
        a: "Tell us the number of rooms or areas in the estimate form and we'll plan the visit around it.",
        pending: true,
      },
    ],
    related: ["upholstery-cleaning", "deep-cleaning", "move-in-move-out-cleaning"],
    provisional: true,
  },
  {
    slug: "upholstery-cleaning",
    name: "Upholstery Cleaning",
    isNew: true,
    icon: "sofa",
    image: "/images/services/upholstery-cleaning.jpg",
    short: "Careful cleaning for sofas, chairs and fabric furniture you use every day.",
    h1: "Upholstery Cleaning in Atlanta, GA",
    metaTitle: "Upholstery Cleaning Atlanta GA | Majestic Cleaning Services",
    metaDescription:
      "Sofa and fabric furniture cleaning in Atlanta, GA. Careful, detail-oriented upholstery cleaning. Text us for a free estimate.",
    intro:
      "Your sofa and chairs see daily use from family, guests and pets. Our upholstery cleaning gives fabric furniture a careful, detail-oriented refresh so it looks and feels inviting again.",
    included: [
      "Review of fabric type and care needs",
      "Attention to arms, cushions and seating areas",
      "Spot treatment of visible marks",
      "Gentle cleaning suited to the piece",
    ],
    benefits: [
      "Furniture that looks cared for",
      "A cleaner feel for everyday seating",
      "Pairs well with carpet cleaning",
    ],
    faqs: [
      {
        q: "Which types of furniture do you clean?",
        a: "Send us a photo of your furniture with your estimate request and we'll confirm whether it's a good fit.",
        pending: true,
      },
    ],
    related: ["carpet-cleaning", "regular-house-cleaning", "deep-cleaning"],
    provisional: true,
  },
  {
    slug: "regular-house-cleaning",
    name: "Regular House Cleaning",
    icon: "home",
    image: "/images/services/regular-house-cleaning.jpg",
    short: "Consistent, reliable cleaning that keeps your home ready for everyday life.",
    h1: "Regular House Cleaning in Atlanta, GA",
    metaTitle: "House Cleaning Atlanta GA | Majestic Cleaning Services",
    metaDescription:
      "Reliable regular house cleaning in Atlanta, GA, backed by 6 years of residential cleaning experience. Text us for a free estimate.",
    intro:
      "Regular house cleaning is where Majestic began. For six years we've helped Atlanta families keep a clean, comfortable home with reliable, personalized service.",
    included: [
      "Dusting of reachable surfaces",
      "Kitchen and bathroom surface cleaning",
      "Floors vacuumed and mopped",
      "Tidy, finished look in every room cleaned",
    ],
    benefits: [
      "More free time for you",
      "A home that stays guest-ready",
      "Service tailored to your household",
    ],
    faqs: [
      {
        q: "Can I choose how often you come?",
        a: "Let us know your preferred frequency when you request an estimate and we'll discuss the options.",
        pending: true,
      },
    ],
    related: ["deep-cleaning", "carpet-cleaning", "upholstery-cleaning"],
    provisional: true,
  },
  {
    slug: "deep-cleaning",
    name: "Deep Cleaning",
    icon: "sparkles",
    image: "/images/services/deep-cleaning.jpg",
    short: "A top-to-bottom clean for the details that everyday cleaning doesn't reach.",
    h1: "Deep Cleaning Services in Atlanta, GA",
    metaTitle: "Deep Cleaning Atlanta GA | Majestic Cleaning Services",
    metaDescription:
      "Detailed, top-to-bottom deep cleaning for Atlanta homes. Ideal for seasonal resets and first visits. Text us for a free estimate.",
    intro:
      "A deep clean goes further than a routine visit. It's the right choice for a seasonal reset, before a special occasion, or as a first visit before starting regular cleaning.",
    included: [
      "Detailed attention to kitchens and bathrooms",
      "Baseboards, edges and corners",
      "Build-up on frequently touched surfaces",
      "Areas that routine cleaning tends to skip",
    ],
    benefits: [
      "A true fresh start for your home",
      "Great before starting regular service",
      "Focus on the details you notice",
    ],
    faqs: [
      {
        q: "How is deep cleaning different from regular cleaning?",
        a: "Deep cleaning spends more time on detail work and build-up, while regular cleaning maintains a home that's already in good shape.",
      },
    ],
    related: ["regular-house-cleaning", "move-in-move-out-cleaning", "carpet-cleaning"],
    provisional: true,
  },
  {
    slug: "move-in-move-out-cleaning",
    name: "Move-In / Move-Out Cleaning",
    icon: "truck",
    image: "/images/services/move-in-move-out-cleaning.jpg",
    short: "Leave your old place spotless or start fresh in your new home.",
    h1: "Move-In / Move-Out Cleaning in Atlanta, GA",
    metaTitle: "Move-In & Move-Out Cleaning Atlanta GA | Majestic Cleaning",
    metaDescription:
      "Move-in and move-out cleaning in Atlanta, GA for renters, owners and sellers. Text Majestic Cleaning Services for a free estimate.",
    intro:
      "Moving is demanding enough. Our move-in and move-out cleaning takes one big task off your list, so the home is ready for its next chapter, whether you're arriving or leaving.",
    included: [
      "Cleaning of empty rooms",
      "Kitchen and bathroom surfaces",
      "Floors throughout the home",
      "A final check before handover",
    ],
    benefits: [
      "Less stress on moving day",
      "Helpful for landlord or buyer walkthroughs",
      "Start fresh in your new home",
    ],
    faqs: [
      {
        q: "Does the home need to be empty?",
        a: "Empty homes are easiest to clean thoroughly. Tell us your moving timeline in the estimate form.",
        pending: true,
      },
    ],
    related: ["deep-cleaning", "carpet-cleaning", "post-construction-cleaning"],
    provisional: true,
  },
  {
    slug: "post-construction-cleaning",
    name: "Post-Construction Cleaning",
    icon: "hardhat",
    image: "/images/services/post-construction-cleaning.jpg",
    short: "Clear away dust and debris after a renovation so you can enjoy the finished space.",
    h1: "Post-Construction Cleaning in Atlanta, GA",
    metaTitle: "Post-Construction Cleaning Atlanta GA | Majestic Cleaning",
    metaDescription:
      "After-renovation and post-construction cleaning in Atlanta, GA. Get your finished space ready to use. Text us for a free estimate.",
    intro:
      "Renovations leave behind fine dust and residue in places you don't expect. Our post-construction cleaning helps turn a finished project into a space that's ready to live or work in.",
    included: [
      "Removal of construction dust from surfaces",
      "Cleaning of fixtures and finishes",
      "Floors cleaned throughout the work area",
      "Detail pass on edges and corners",
    ],
    benefits: [
      "Enjoy your renovation sooner",
      "Show off new finishes properly",
      "Suited to homes and small projects",
    ],
    faqs: [
      {
        q: "When should I book post-construction cleaning?",
        a: "Once the main construction work is finished. Share your project timeline when you request an estimate.",
        pending: true,
      },
    ],
    related: ["deep-cleaning", "commercial-cleaning", "move-in-move-out-cleaning"],
    provisional: true,
  },
  {
    slug: "commercial-cleaning",
    name: "Commercial Cleaning",
    icon: "building",
    image: "/images/services/commercial-cleaning.jpg",
    short: "Professional cleaning that keeps offices and business spaces looking their best.",
    h1: "Commercial Cleaning in Atlanta, GA",
    metaTitle: "Commercial Cleaning Atlanta GA | Majestic Cleaning Services",
    metaDescription:
      "Commercial and office cleaning in Atlanta, GA with reliable, personalized service. Text Majestic Cleaning Services for a free estimate.",
    intro:
      "A clean workspace makes a strong first impression on clients and a better day for your team. We bring the same reliability we're known for in homes to offices and business spaces.",
    included: [
      "Workspaces and common areas",
      "Restrooms and break areas",
      "Floors throughout the space",
      "A plan built around your business",
    ],
    benefits: [
      "A professional first impression",
      "A more pleasant place to work",
      "Scheduling that suits your business",
    ],
    faqs: [
      {
        q: "Can you clean outside business hours?",
        a: "Let us know your preferred schedule in the estimate request and we'll discuss availability.",
        pending: true,
      },
    ],
    related: ["post-construction-cleaning", "deep-cleaning", "carpet-cleaning"],
    provisional: true,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
