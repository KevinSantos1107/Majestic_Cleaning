export type ServiceRegionId =
  | "north-atlanta"
  | "northwest-atlanta"
  | "northeast-atlanta"
  | "central-east-atlanta"
  | "south-west-atlanta";

export type ServiceArea = {
  name: string;
  slug: string;
  region: ServiceRegionId;
  active: boolean;
  featured?: boolean;
};

export type ServiceRegion = {
  id: ServiceRegionId;
  name: string;
  areas: ServiceArea[];
};

const toSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function makeRegionAreas(
  region: ServiceRegionId,
  cities: readonly string[],
  featuredSet: ReadonlySet<string>,
): ServiceArea[] {
  return cities.map((name) => ({
    name,
    slug: toSlug(name),
    region,
    active: true,
    featured: featuredSet.has(name),
  }));
}

const FEATURED_HUBS = new Set([
  "Atlanta",
  "Marietta",
  "Alpharetta",
  "Roswell",
  "Sandy Springs",
  "Decatur",
]);

export const SERVICE_AREAS_STATEMENT =
  "Proudly serving Atlanta and surrounding communities. Extended service areas are available upon request. Additional travel fees may apply to locations more than 30 driving miles from our service base.";

export const serviceRegions: ServiceRegion[] = [
  {
    id: "north-atlanta",
    name: "North Atlanta",
    areas: makeRegionAreas(
      "north-atlanta",
      [
        "Woodstock",
        "Canton",
        "Roswell",
        "Alpharetta",
        "Milton",
        "Cumming",
        "Johns Creek",
        "Sandy Springs",
      ],
      FEATURED_HUBS,
    ),
  },
  {
    id: "northwest-atlanta",
    name: "Northwest Atlanta",
    areas: makeRegionAreas(
      "northwest-atlanta",
      ["Marietta", "Kennesaw", "Acworth", "Smyrna", "Vinings", "Powder Springs", "Dallas"],
      FEATURED_HUBS,
    ),
  },
  {
    id: "northeast-atlanta",
    name: "Northeast Atlanta",
    areas: makeRegionAreas(
      "northeast-atlanta",
      ["Dunwoody", "Peachtree Corners", "Norcross", "Duluth", "Suwanee", "Buford", "Lawrenceville"],
      FEATURED_HUBS,
    ),
  },
  {
    id: "central-east-atlanta",
    name: "Central & East Atlanta",
    areas: makeRegionAreas(
      "central-east-atlanta",
      ["Atlanta", "Brookhaven", "Chamblee", "Tucker", "Decatur", "Stone Mountain"],
      FEATURED_HUBS,
    ),
  },
  {
    id: "south-west-atlanta",
    name: "South & West Atlanta",
    areas: makeRegionAreas(
      "south-west-atlanta",
      [
        "Stockbridge",
        "McDonough",
        "Jonesboro",
        "Fayetteville",
        "Peachtree City",
        "Douglasville",
        "Austell",
        "Mableton",
      ],
      FEATURED_HUBS,
    ),
  },
];

export const serviceAreas: ServiceArea[] = serviceRegions.flatMap((r) => r.areas);
export const activeAreas = () => serviceAreas.filter((a) => a.active);
export const featuredAreas = () => serviceAreas.filter((a) => a.active && a.featured);
