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
  highlights?: string[];
  included: string[];
  idealFor?: string;
  benefits: string[];
  beforeAlt?: string;
  afterAlt?: string;
  beforeImage?: string;
  afterImage?: string;
  beforeAfterIntro?: string;
  galleryAspect?: "3/4" | "4/3";
  galleryIntro?: string;
  gallery?: { src: string; alt: string; objectPosition?: string }[];
  ctaTitle?: string;
  ctaText?: string;
  faqs: FaqItem[];
  related: string[];
  /** true until the client sends the official copy for this page */
  provisional: boolean;
  /** Optional ISO 8601 date (YYYY-MM-DD) for sitemap <lastmod> accuracy */
  updatedAt?: string;
};

export const services: Service[] = [
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    isNew: true,
    icon: "layers",
    image: "/images/services/carpet-cleaning.webp",
    short: "Restore the freshness, beauty and comfort of your carpets.",
    h1: "Professional Carpet Cleaning in Atlanta, GA",
    metaTitle: "Carpet Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Professional carpet cleaning in Atlanta, GA. Refresh carpets with deep extraction and targeted stain treatment. Request a free estimate from Majestic.",
    intro:
      "Restore the freshness, beauty and comfort of your carpets. Everyday foot traffic, spills and accumulated dirt can leave carpets looking dull. Majestic Cleaning Services uses professional equipment and targeted cleaning solutions to refresh carpeted areas and improve their appearance. We assess the condition of your carpet and select an appropriate treatment for the best possible result.",
    highlights: ["Deep Extraction", "Targeted Stain Treatment", "Professional Care"],
    included: [
      "Assessment of carpet condition and high-traffic areas",
      "Pre-treatment of suitable stains and spots",
      "Professional extraction cleaning of accessible carpeted areas",
      "Targeted treatment to help reduce odors and embedded dirt",
      "Final inspection of the cleaned areas",
    ],
    idealFor:
      "Bedrooms, living rooms, hallways, carpeted stairs and other accessible carpeted areas.",
    benefits: [
      "Restores freshness, beauty and comfort",
      "Targeted treatment for stains, odors and embedded dirt",
      "Assessment-based cleaning with professional equipment",
    ],
    beforeAlt: "Carpeted stairs before professional cleaning",
    afterAlt: "Carpeted stairs after professional cleaning",
    beforeImage: "/images/work/carpet-cleaning/before.webp",
    afterImage: "/images/work/carpet-cleaning/after.webp",
    beforeAfterIntro:
      "Real stair and landing extraction result from a Majestic Cleaning Services project in Greater Atlanta. Results may vary by carpet fiber and stain age.",
    galleryAspect: "3/4",
    gallery: [
      {
        src: "/images/work/carpet-cleaning/gallery-1.webp",
        alt: "Freshly extracted and groomed gray bedroom carpet",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-2.webp",
        alt: "Clean carpeted staircase with uniform grooming lines",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-3.webp",
        alt: "Refreshed carpeted hallway after deep extraction cleaning",
      },
      // Provisórias (qualidade/enquadramento secundário — revisar depois)
      {
        src: "/images/work/carpet-cleaning/gallery-4-provisoria.webp",
        alt: "Freshly extracted bedroom carpet with clean grooming lines",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-5-provisoria.webp",
        alt: "Cleaned walk-in closet carpet with uniform extraction lines",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-6-provisoria.webp",
        alt: "Clean beige bedroom carpet after deep extraction",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-7-provisoria.webp",
        alt: "Empty bedroom carpet refreshed after extraction cleaning",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-8-provisoria.webp",
        alt: "Cleaned gray carpet in bright bedroom",
      },
      {
        src: "/images/work/carpet-cleaning/gallery-9-provisoria.webp",
        alt: "Refreshed gray bedroom carpet from secondary angle",
      },
    ],
    ctaTitle: "Ready for Fresher Carpets?",
    faqs: [
      {
        q: "Can you remove all types of stains?",
        a: "No. We use appropriate professional products and methods, but some stains or discoloration may be permanent.",
      },
      {
        q: "How long does carpet take to dry?",
        a: "Drying time varies by carpet type, humidity, airflow and cleaning conditions. Ventilation may help.",
      },
      {
        q: "Do I need to move furniture?",
        a: "Yes, if you want the areas underneath or behind it cleaned. We do not move furniture.",
      },
      {
        q: "Can you help with pet odors?",
        a: "We can provide targeted treatment to help reduce odors, but complete removal is not guaranteed.",
      },
    ],
    related: ["upholstery-cleaning", "deep-cleaning", "move-in-move-out-cleaning"],
    provisional: false,
  },
  {
    slug: "upholstery-cleaning",
    name: "Upholstery Cleaning",
    isNew: true,
    icon: "sofa",
    image: "/images/services/upholstery-cleaning.webp",
    short: "Refresh the furniture you love.",
    h1: "Professional Upholstery Cleaning in Atlanta, GA",
    metaTitle: "Upholstery Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Refresh sofas, sectionals and fabric furniture with professional upholstery cleaning in Atlanta, GA. Contact Majestic for a free estimate.",
    intro:
      "Refresh the furniture you love. Keep your favorite furniture looking and feeling refreshed. Our upholstery cleaning service addresses everyday dirt, spots and odors on suitable fabric surfaces, with careful attention to the material and its condition. We choose the cleaning approach based on the fabric and the results that can reasonably be achieved.",
    highlights: ["Fabric-Focused Care", "Targeted Spot Treatment", "Furniture Refresh"],
    included: [
      "Assessment of upholstery material and condition",
      "Appropriate pre-treatment of stains and heavily used areas",
      "Professional cleaning of agreed accessible upholstered surfaces",
      "Targeted odor-reduction treatment where appropriate",
      "Final inspection and drying guidance",
    ],
    idealFor:
      "Fabric sofas, sectionals, loveseats, armchairs and upholstered chairs, subject to material suitability.",
    benefits: [
      "Fabric-focused care matched to material condition",
      "Targets everyday dirt, spots and odors",
      "Refreshes sofas, sectionals and upholstered seating",
    ],
    beforeAlt: "Upholstered sofa before cleaning",
    afterAlt: "Upholstered sofa after cleaning",
    beforeAfterIntro:
      "Completed upholstery projects and side-by-side results from Majestic Cleaning Services in Atlanta.",
    galleryAspect: "4/3",
    gallery: [
      {
        src: "/images/work/upholstery-cleaning/gallery-1.webp",
        alt: "Cleaned gray reclining sectional sofa in living room",
      },
      {
        src: "/images/work/upholstery-cleaning/gallery-2.webp",
        alt: "Refreshed fabric sofa after professional upholstery cleaning",
      },
      {
        src: "/images/work/upholstery-cleaning/gallery-3.webp",
        alt: "Side-by-side comparison of striped upholstery cushion before and after cleaning",
      },
    ],
    ctaTitle: "Give Your Furniture a Fresh Start",
    faqs: [
      {
        q: "Can you clean every upholstery fabric?",
        a: "We assess the fabric and its cleaning requirements first. Some delicate materials may require special care or may not be suitable.",
      },
      {
        q: "Will all stains and odors disappear?",
        a: "We aim for the best achievable results; complete stain or odor removal cannot be guaranteed.",
      },
      {
        q: "When can I use my furniture again?",
        a: "Wait until the upholstery is fully dry. Time varies with material, airflow and humidity.",
      },
      {
        q: "Do you move furniture?",
        a: "No. Please make the furniture and nearby working area accessible before our arrival.",
      },
    ],
    related: ["carpet-cleaning", "regular-house-cleaning", "deep-cleaning"],
    provisional: false,
  },
  {
    slug: "regular-house-cleaning",
    name: "Regular House Cleaning",
    icon: "home",
    image: "/images/services/regular-house-cleaning.webp",
    short: "A consistently clean home, without the stress.",
    h1: "Regular House Cleaning in Atlanta, GA",
    metaTitle: "Regular House Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Reliable regular house cleaning in Atlanta, GA. One-time and recurring residential cleaning tailored to your home. Get a free estimate.",
    intro:
      "A consistently clean home, without the stress. Enjoy the comfort of a well-maintained home without spending your time on routine cleaning. Majestic provides dependable residential cleaning designed around your home, priorities and preferred schedule. Whether you need a one-time refresh or recurring service, we help keep everyday spaces clean and welcoming.",
    highlights: ["Reliable Routine Care", "Flexible Scheduling", "Attention to Detail"],
    included: [
      "Dusting accessible furniture, shelves and surfaces",
      "Vacuuming and mopping accessible floors",
      "Cleaning kitchen countertops, sink and exterior appliance surfaces",
      "Cleaning bathroom sinks, toilets, mirrors and accessible surfaces",
      "Emptying household trash bins and tidying agreed accessible areas",
    ],
    idealFor: "Routine upkeep for occupied homes, apartments and recurring cleaning arrangements.",
    benefits: [
      "Consistent, well-maintained home without the stress",
      "One-time refresh or recurring schedule tailored to you",
      "Detail-oriented care for kitchens, baths and living areas",
    ],
    beforeAlt: "Residential space before regular house cleaning",
    afterAlt: "Residential space after regular house cleaning",
    beforeAfterIntro:
      "Real residential spaces maintained by Majestic Cleaning Services across Greater Atlanta.",
    galleryAspect: "3/4",
    gallery: [
      {
        src: "/images/work/regular-house-cleaning/gallery-1.webp",
        alt: "Clean open living room maintained with regular house cleaning",
      },
      {
        src: "/images/work/regular-house-cleaning/gallery-2.webp",
        alt: "Spotless modern kitchen island and floors after routine cleaning",
      },
      {
        src: "/images/work/regular-house-cleaning/gallery-3.webp",
        alt: "Freshly cleaned double-vanity bathroom with dark tile floor",
      },
      // Provisórias (ângulo alternativo / resolução menor — revisar depois)
      {
        src: "/images/work/regular-house-cleaning/gallery-4-provisoria.webp",
        alt: "Clean modern living room and French doors from secondary angle",
      },
      {
        src: "/images/work/regular-house-cleaning/gallery-5-provisoria.webp",
        alt: "Bright sunroom seating area after routine house cleaning",
      },
    ],
    ctaTitle: "Enjoy a Cleaner Home, More Often",
    faqs: [
      {
        q: "How often can I schedule regular cleaning?",
        a: "We can discuss weekly, biweekly, monthly or one-time appointments based on your needs and availability.",
      },
      {
        q: "What is the difference between regular and deep cleaning?",
        a: "Regular cleaning maintains everyday cleanliness; deep cleaning targets accumulated buildup and more detailed areas.",
      },
      {
        q: "Do you bring supplies and equipment?",
        a: "Yes. We provide necessary supplies and equipment. If you request specific products, please provide them in advance.",
      },
      {
        q: "Do I need to be home?",
        a: "No, provided safe and authorized access has been arranged in advance.",
      },
    ],
    related: ["deep-cleaning", "carpet-cleaning", "upholstery-cleaning"],
    provisional: false,
  },
  {
    slug: "deep-cleaning",
    name: "Deep Cleaning",
    icon: "sparkles",
    image: "/images/services/deep-cleaning.webp",
    short: "Exceptional attention to every detail.",
    h1: "Professional Deep Cleaning in Atlanta, GA",
    metaTitle: "Deep Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Professional deep house cleaning in Atlanta, GA. Detailed care for accumulated dust, dirt and buildup. Request your free estimate.",
    intro:
      "Exceptional attention to every detail. When your home needs more than routine maintenance, a deep cleaning provides extra attention to accumulated dirt, dust and buildup. Our team focuses on accessible, frequently overlooked areas and agreed priorities to help restore a refreshed, cared-for environment.",
    highlights: ["Detailed Cleaning", "Buildup Removal", "Whole-Home Refresh"],
    included: [
      "Detailed dusting of accessible surfaces, baseboards and trim",
      "Wiping accessible doors, handles, switches and fixtures",
      "Detailed kitchen surface and exterior appliance cleaning",
      "Extra attention to bathroom surfaces, fixtures and buildup",
      "Vacuuming and mopping accessible floors, edges and corners",
      "Cleaning additional agreed areas based on the estimate",
    ],
    idealFor:
      "First-time appointments, seasonal cleaning, homes that need extra attention or preparation for recurring service.",
    benefits: [
      "Extra attention to accumulated dirt, dust and buildup",
      "Focus on frequently overlooked edges, corners and trim",
      "Ideal first-time reset or preparation for recurring service",
    ],
    beforeAlt: "Oven interior and glass door with baked-on residue before deep cleaning",
    afterAlt: "Clean oven interior and clear glass door after deep cleaning",
    beforeImage: "/images/work/deep-cleaning/before.webp",
    afterImage: "/images/work/deep-cleaning/after.webp",
    beforeAfterIntro:
      "Real oven interior deep-cleaning transformation from a Majestic project. Appliance interiors are available by request in your estimate.",
    galleryAspect: "3/4",
    gallery: [
      {
        src: "/images/work/deep-cleaning/gallery-1.webp",
        alt: "Detailed deep cleaning of kitchen island countertops and backsplash",
      },
      {
        src: "/images/work/deep-cleaning/gallery-2.webp",
        alt: "Deep-cleaned stainless steel gas stove and grates",
      },
      {
        src: "/images/work/deep-cleaning/gallery-3.webp",
        alt: "Freshly scrubbed and mopped kitchen floor after deep cleaning",
      },
      // Provisórias (enquadramento/proporção secundária — revisar depois)
      {
        src: "/images/work/deep-cleaning/gallery-4-provisoria.webp",
        alt: "Deep-cleaned bathroom vanity and dark tile flooring",
      },
      {
        src: "/images/work/deep-cleaning/gallery-5-provisoria.webp",
        alt: "Freshly cleaned wood laminate room floor after deep cleaning",
      },
      {
        src: "/images/work/deep-cleaning/gallery-6-provisoria.webp",
        alt: "Spotless stainless steel kitchen sink and faucet after deep cleaning",
      },
    ],
    ctaTitle: "Give Your Home the Attention It Deserves",
    faqs: [
      {
        q: "When should I book a deep cleaning?",
        a: "It is a good choice for a first visit, seasonal refresh or when routine care is not enough.",
      },
      {
        q: "Are oven and refrigerator interiors included?",
        a: "Please request these areas when obtaining your estimate so we can confirm the scope and price.",
      },
      {
        q: "How long does deep cleaning take?",
        a: "Time depends on the size, condition and agreed scope of your home.",
      },
      {
        q: "Do you move furniture or personal belongings?",
        a: "No. Please clear accessible areas and move furniture beforehand if you want underneath it cleaned.",
      },
    ],
    related: ["regular-house-cleaning", "move-in-move-out-cleaning", "carpet-cleaning"],
    provisional: false,
  },
  {
    slug: "move-in-move-out-cleaning",
    name: "Move-In / Move-Out Cleaning",
    icon: "truck",
    image: "/images/services/move-in-move-out-cleaning.webp",
    short: "A fresh start begins with a clean space.",
    h1: "Move-In / Move-Out Cleaning in Atlanta, GA",
    metaTitle: "Move-In / Move-Out Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Move-in and move-out cleaning in Atlanta, GA. Prepare your home for its next occupants with detailed cleaning. Get a free estimate.",
    intro:
      "A fresh start begins with a clean space. Make your transition easier with detailed cleaning for your move. Whether you are preparing to settle into a new home or leaving a property, we focus on the agreed accessible areas to help create a clean, welcoming environment for the next occupants.",
    highlights: ["Move-Ready Spaces", "Detailed Surface Care", "Flexible Scheduling"],
    included: [
      "Dusting accessible surfaces, baseboards and trim",
      "Cleaning accessible kitchen countertops, sinks and exterior appliances",
      "Detailed bathroom cleaning and accessible fixtures",
      "Vacuuming and mopping accessible floors",
      "Cleaning agreed empty cabinet or drawer interiors and other requested areas when included in the estimate",
    ],
    idealFor:
      "Empty or nearly empty homes, rental transitions, property handovers and moving preparation.",
    benefits: [
      "Makes moving transitions easier for arriving or leaving",
      "Focuses on agreed accessible areas for a move-ready home",
      "Flexible scheduling around your moving timeline",
    ],
    beforeAlt: "Empty property before move-out cleaning",
    afterAlt: "Empty property after move-out cleaning",
    beforeAfterIntro:
      "Move-ready kitchens, bathrooms, and open living spaces prepared by Majestic Cleaning Services.",
    galleryAspect: "3/4",
    gallery: [
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-1.webp",
        alt: "Empty modern kitchen cleaned and ready for move-in",
      },
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-2.webp",
        alt: "Empty double-vanity bathroom sanitized for property handover",
      },
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-3.webp",
        alt: "Clean empty white kitchen with polished floors and appliances",
      },
      // Provisórias (resolução menor ou recorte lateral 4:3 em 3:4 — revisar depois)
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-4-provisoria.webp",
        alt: "Empty hardwood living room cleaned for move-in",
      },
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-5-provisoria.webp",
        alt: "Empty wood-cabinet kitchen cleaned for property handover",
      },
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-6-provisoria.webp",
        alt: "Large empty kitchen island and hardwood floor ready for move-in",
      },
      {
        src: "/images/work/move-in-move-out-cleaning/gallery-7-provisoria.webp",
        alt: "Empty pantry shelves wiped and sanitized for move-out",
      },
    ],
    ctaTitle: "Start Your Next Chapter with a Cleaner Space",
    faqs: [
      {
        q: "Should the property be empty?",
        a: "An empty or nearly empty property is ideal. Please remove belongings and make the agreed areas accessible.",
      },
      {
        q: "Are appliance or cabinet interiors included?",
        a: "They can be discussed when requesting an estimate and included in the confirmed scope.",
      },
      {
        q: "Will I get my security deposit back?",
        a: "We work carefully to meet the agreed cleaning scope, but cannot guarantee a landlord’s deposit decision.",
      },
      {
        q: "Do utilities need to be available?",
        a: "Yes. Please ensure safe access and suitable electrical outlets, and any other utilities needed for the agreed cleaning.",
      },
    ],
    related: ["deep-cleaning", "carpet-cleaning", "post-construction-cleaning"],
    provisional: false,
  },
  {
    slug: "post-construction-cleaning",
    name: "Post-Construction Cleaning",
    icon: "hardhat",
    image: "/images/services/post-construction-cleaning.webp",
    short: "From renovation dust to a refreshed space.",
    h1: "Post-Construction Cleaning in Atlanta, GA",
    metaTitle: "Post-Construction Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Post-construction and renovation cleaning in Atlanta, GA. Detailed cleanup of accessible dust and surfaces. Request a customized free estimate.",
    intro:
      "From renovation dust to a refreshed space. Renovations can leave fine dust and residue on floors, fixtures and other accessible surfaces. Majestic helps prepare completed renovation projects for everyday use with a detailed cleaning plan tailored to the condition and scope of the property.",
    highlights: [
      "Construction Dust Cleanup",
      "Detailed Finishing Touches",
      "Project-Based Estimates",
    ],
    included: [
      "Removal of accessible settled construction dust",
      "Dusting and wiping agreed surfaces, trim and fixtures",
      "Cleaning accessible doors, cabinets and exterior appliance surfaces",
      "Vacuuming and mopping appropriate accessible flooring",
      "Final review of agreed finished areas",
    ],
    idealFor:
      "Completed residential renovations and construction projects ready for a final cleaning.",
    benefits: [
      "Removes fine settled dust from finished surfaces and fixtures",
      "Detailed cleaning plan tailored to your project's condition",
      "Prepares renovated rooms for everyday use",
    ],
    beforeAlt: "Renovated kitchen with protective paper and construction dust before cleaning",
    afterAlt:
      "Finished kitchen with polished countertops and clean wood floors after post-construction cleaning",
    beforeImage: "/images/work/post-construction-cleaning/before.webp",
    afterImage: "/images/work/post-construction-cleaning/after.webp",
    beforeAfterIntro:
      "Real post-renovation kitchen cleanup from construction residue to move-in readiness. Results may vary by project scope.",
    galleryAspect: "3/4",
    gallery: [
      {
        src: "/images/work/post-construction-cleaning/gallery-1.webp",
        alt: "Finished kitchen island and dark wood floors after post-construction cleaning",
      },
      {
        src: "/images/work/post-construction-cleaning/gallery-2.webp",
        alt: "Clean hardwood floor and window trim cleared of renovation debris",
      },
      // Provisórias (recorte 4:3 em 3:4 — revisar depois)
      {
        src: "/images/work/post-construction-cleaning/gallery-3-provisoria.webp",
        alt: "Open-plan kitchen and hardwood floor cleared after renovation",
        objectPosition: "object-[35%_center]",
      },
      {
        src: "/images/work/post-construction-cleaning/gallery-4-provisoria.webp",
        alt: "Empty renovated room with clean windows and flooring",
      },
    ],
    ctaTitle: "Bring the Finishing Touch to Your Renovation",
    faqs: [
      {
        q: "When should I schedule post-construction cleaning?",
        a: "Once construction work is complete and the property is safe for cleaning. Coordinate timing with your contractor.",
      },
      {
        q: "Do you remove heavy construction debris?",
        a: "Our focus is cleaning accessible surfaces and settled dust. Large debris, hazardous materials and disposal needs must be discussed in advance.",
      },
      {
        q: "Can you remove paint or adhesive residue?",
        a: "Tell us about these materials before scheduling. Removal depends on the surface, residue and agreed scope.",
      },
      {
        q: "How is the service priced?",
        a: "We assess the size, condition, dust level and requested areas before providing a custom estimate.",
      },
    ],
    related: ["deep-cleaning", "commercial-cleaning", "move-in-move-out-cleaning"],
    provisional: false,
  },
  {
    slug: "commercial-cleaning",
    name: "Commercial Cleaning",
    isNew: true,
    icon: "building",
    image: "/images/services/commercial-cleaning.webp",
    short: "A cleaner workplace. A stronger first impression.",
    h1: "Professional Commercial Cleaning in Atlanta, GA",
    metaTitle: "Commercial Cleaning Atlanta, GA | Majestic Cleaning",
    metaDescription:
      "Commercial cleaning for offices and businesses in the Atlanta area. One-time or recurring service, plus commercial carpet cleaning. Free estimate.",
    intro:
      "A clean workplace makes a difference for your team and the people who walk through your doors. Majestic Cleaning Services provides commercial cleaning for offices and businesses in the Atlanta area. Tell us about your space, what needs attention, and how often you’d like service. We’ll put together a free estimate based on your needs.",
    highlights: ["Offices & Businesses", "Flexible Scheduling", "Commercial Carpet Care"],
    included: [
      "Reception areas and shared spaces",
      "Restrooms and employee break rooms",
      "Dusting and wiping accessible surfaces",
      "Vacuuming, sweeping, and mopping",
      "Trash removal",
      "Commercial carpet cleaning, available upon request",
    ],
    idealFor: "Offices, reception areas, break rooms, and commercial spaces in the Atlanta area.",
    benefits: [
      "A cleaner workplace for your team and visitors",
      "Flexible one-time or recurring service schedules",
      "Custom estimates tailored to your space and priorities",
    ],
    beforeAlt: "Commercial workspace before cleaning",
    afterAlt: "Commercial workspace after cleaning",
    beforeAfterIntro:
      "Real commercial carpet extraction and large-hall cleaning projects by Majestic Cleaning Services.",
    galleryAspect: "3/4",
    galleryIntro:
      "Commercial carpet cleaning performed by Majestic Cleaning Services in the Atlanta area. Tap any photo to enlarge.",
    gallery: [
      {
        src: "/images/work/commercial-cleaning/gallery-1.webp",
        alt: "Large commercial hall and auditorium with freshly cleaned carpet",
      },
      {
        src: "/images/work/commercial-cleaning/gallery-2.webp",
        alt: "Close-up of commercial carpet extraction showing cleaned vs uncleaned pass",
      },
      {
        src: "/images/work/commercial-cleaning/gallery-3.webp",
        alt: "Commercial carpet extraction in progress across large facility floor",
      },
    ],
    ctaTitle: "Let’s Talk About Your Space",
    ctaText:
      "Tell us what your business needs, and we’ll send you a free estimate based on the space and the work requested.",
    faqs: [
      {
        q: "Can I request one-time or recurring cleaning?",
        a: "Yes. Tell us how often you’d like service and your preferred schedule. We’ll confirm availability when we prepare your estimate.",
      },
      {
        q: "Can I request carpet cleaning for my business?",
        a: "Yes. Let us know which carpeted areas need attention, such as hallways, offices, or reception areas, so we can include them in your estimate.",
      },
      {
        q: "How do I get a commercial cleaning estimate?",
        a: "Send us your business ZIP code, the approximate size of the space, and the areas you’d like cleaned. We’ll follow up by message to confirm the details.",
      },
    ],
    related: ["post-construction-cleaning", "deep-cleaning", "carpet-cleaning"],
    provisional: false,
  },
];

export const SERVICE_SHORT_LABELS: Record<string, string> = {
  "carpet-cleaning": "Carpet",
  "upholstery-cleaning": "Upholstery",
  "regular-house-cleaning": "House",
  "deep-cleaning": "Deep",
  "move-in-move-out-cleaning": "Move-In / Out",
  "post-construction-cleaning": "Post-Construction",
  "commercial-cleaning": "Commercial",
};

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const hasBeforeAfterPhotos = (s: Service): boolean => Boolean(s.beforeImage && s.afterImage);

export const getBeforeAfterServices = (): Service[] => services.filter(hasBeforeAfterPhotos);
