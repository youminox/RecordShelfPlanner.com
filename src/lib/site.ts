export const SITE_DOMAIN = "RecordShelfPlanner.com";
export const SITE_NAME = "RecordShelfPlanner";
export const SITE_URL = "https://recordshelfplanner.com";
export const SITE_TAGLINE =
  "Empirical Vinyl Record Shelf Space Calculator & Archival Storage Guide";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";
export const LAST_DATA_VERIFIED = "2026-12-10";
export const LAST_DATA_VERIFIED_LABEL = "December 10, 2026";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  targetTransactional: number;
  targetInformational: number;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "vinyl-storage-furniture-shelving",
    name: "Vinyl Record Storage Shelves & Modular Cube Furniture",
    shortName: "Vinyl Shelving",
    description:
      "Cube shelving, solid hardwood cabinets, modular steel racks, and high-capacity vinyl bookcases benchmarked by real sleeved single and double gatefold LP density.",
    icon: "🗄️",
    targetTransactional: 12,
    targetInformational: 210,
  },
  {
    slug: "turntable-stands-media-consoles",
    name: "Turntable Stands & Vinyl Media Console Cabinets",
    shortName: "Turntable Stands",
    description:
      "Mid-century vinyl consoles, isolated turntable stands, and receiver-ready audio racks with verified internal bay heights for sleeved 12-inch LPs.",
    icon: "🎛️",
    targetTransactional: 6,
    targetInformational: 175,
  },
  {
    slug: "record-carrying-cases-crates",
    name: "Vinyl Record Carrying Cases, Flight Cases & Crates",
    shortName: "Cases & Crates",
    description:
      "Aluminum flight cases, wooden record crates, stackable archival bins, and padded DJ bags tested for real capacity with outer poly sleeves and gatefold jackets.",
    icon: "🧳",
    targetTransactional: 9,
    targetInformational: 190,
  },
  {
    slug: "vinyl-record-dividers-organization",
    name: "Vinyl Record Dividers, A–Z Tabs & Single/Double LP Sorting",
    shortName: "Dividers & Sorting",
    description:
      "Hardwood, acrylic, and archival polypropylene record dividers plus ergonomic indexing workflows for organizing single LPs, gatefolds, and box sets.",
    icon: "🗂️",
    targetTransactional: 6,
    targetInformational: 190,
  },
  {
    slug: "outer-record-sleeves-gatefold",
    name: "Outer Record Sleeves for Single & Double Gatefold LPs",
    shortName: "Outer Sleeves",
    description:
      "3 mil, 4 mil, and 5 mil BOPP, CPP, and polyethylene outer sleeves, resealable flaps, and dual-pocket gatefold covers evaluated for clarity and shelf thickness impact.",
    icon: "🛡️",
    targetTransactional: 7,
    targetInformational: 190,
  },
  {
    slug: "anti-static-inner-sleeves",
    name: "Anti-Static Inner Record Sleeves & Archival Liners",
    shortName: "Inner Sleeves",
    description:
      "HDPE rice-paper archival sleeves, round-bottom Japanese liners, and poly-lined paper sleeves compared for static control, groove protection, and jacket fit.",
    icon: "💿",
    targetTransactional: 6,
    targetInformational: 185,
  },
  {
    slug: "sample-shelf-space-measurement",
    name: "Sample-Based LP Thickness Math & Collection Growth Planning",
    shortName: "Sample Space Math",
    description:
      "Empirical sample measurement techniques that replace inaccurate universal LP averages with real caliper/ruler data for your exact collection and future purchases.",
    icon: "📐",
    targetTransactional: 2,
    targetInformational: 185,
  },
  {
    slug: "shelf-weight-load-archival-care",
    name: "Vinyl Shelf Weight Loads, Deflection & Climate Protection",
    shortName: "Weight & Care",
    description:
      "Structural load limits per linear foot, shelf backstop rods, bookend tension, floor joist weight distribution, and warp prevention for growing vinyl libraries.",
    icon: "⚖️",
    targetTransactional: 2,
    targetInformational: 175,
  },
];

export function getClusterBySlug(slug: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}
