export const AMAZON_TAG_US = "recordshelfplanner-20";
export const AMAZON_TAG_ES = "recordshelfplanner-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductItem {
  id: string;
  cluster: string;
  badge: string;
  title: string;
  subtitle: string;
  specs: string[];
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES || queryUS)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export const AMAZON_CATALOG: Record<string, AmazonProductItem[]> = {
  "vinyl-storage-furniture-shelving": [
    {
      id: "bhg-8cube-vinyl-shelf",
      cluster: "vinyl-storage-furniture-shelving",
      badge: "Top Modular Cube Pick",
      title: "8-Cube Heavy-Duty Vinyl Record Storage Organizer (13-Inch Bays)",
      subtitle:
        "Thick laminated panels engineered for 320–440 sleeved single and double gatefold LPs with vertical dividers.",
      specs: [
        "13.0 in × 13.0 in internal bay clearance fits 12.75 in sleeved gatefolds",
        "100 lb top deck load + 30 lb per cubby shelf rating",
        "Compatible with rear spacer rods to keep record spines flush",
      ],
      queryUS: "8 cube vinyl record storage shelf heavy duty 13 inch",
      queryES: "estanteria cubos discos vinilo 8 huecos madera resistente",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "crosley-liam-vinyl-cabinet",
      cluster: "vinyl-storage-furniture-shelving",
      badge: "Best Solid Wood Aesthetics",
      title: "Mid-Century Walnut Vinyl Record Storage Cabinet (300+ LP Capacity)",
      subtitle:
        "Reinforced center divider bars and tapered hardwood legs built to prevent sag under 180g audiophile collections.",
      specs: [
        "Vertical steel wire dividers every 10 inches eliminate record lean",
        "14.25 in internal vertical height clears tall A–Z index tabs",
        "Solid back panel protects jackets from wall scuffs and dust",
      ],
      queryUS: "mid century walnut vinyl record storage cabinet 300 lp",
      queryES: "mueble madera nogal discos vinilo 300 lp",
      ctaLabel: "View on Amazon",
    },
  ],
  "turntable-stands-media-consoles": [
    {
      id: "novogratz-turntable-stand",
      cluster: "turntable-stands-media-consoles",
      badge: "Best Turntable + Storage Console",
      title: "Wide Turntable Stand with Dual Vinyl Record Bays & Amp Shelf",
      subtitle:
        "Dedicated 20-inch top surface for full-size audiophile turntables plus lower vertical dividers for 180–240 sleeved LPs.",
      specs: [
        "Cable pass-through ports for phono preamp and powered monitor wiring",
        "Dedicated receiver/amplifier shelf above lower record cubbies",
        "Reinforced steel frame reduces floorborne footfall resonance",
      ],
      queryUS: "wide turntable stand vinyl record storage console with amp shelf",
      queryES: "mesa tocadiscos mueble discos vinilo amplificador",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "record-carrying-cases-crates": [
    {
      id: "odyssey-100lp-flight-case",
      cluster: "record-carrying-cases-crates",
      badge: "Best 100-LP Flight Case",
      title: "Odyssey KLP2 Heavy-Duty Aluminum Vinyl Record Flight Case",
      subtitle:
        "Foam-lined aluminum-trimmed hard case holding 65–75 sleeved single & gatefold LPs securely during moves or DJ gigs.",
      specs: [
        "Fully foam-lined interior protects corner tips from transit impact",
        "Recessed spring-loaded handle and lockable butterfly latches",
        "Rubber bottom feet allow stable vertical stacking in closets",
      ],
      queryUS: "Odyssey KLP2 vinyl record storage case 12 inch",
      queryES: "maleta transporte discos vinilo aluminio 70 lp",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "victrola-wood-vinyl-crate",
      cluster: "record-carrying-cases-crates",
      badge: "Best Stackable Wood Crate",
      title: "Solid Wood Stackable Vinyl Record Storage Crate (50-LP Bin)",
      subtitle:
        "Open-top flip-through wooden crate ideal for 'now playing' rotations, recent record-store hauls, and overflow storage.",
      specs: [
        "13.5 in interior width accommodates 4 mil sleeved double gatefolds",
        "Integrated side carry cutouts for moving 30–35 lb loads safely",
        "Smooth sanded interior slats prevent outer sleeve snags",
      ],
      queryUS: "solid wood vinyl record storage crate 50 lp",
      queryES: "caja madera discos vinilo 50 lp almacenamiento",
      ctaLabel: "View on Amazon",
    },
  ],
  "vinyl-record-dividers-organization": [
    {
      id: "bcw-az-record-dividers",
      cluster: "vinyl-record-dividers-organization",
      badge: "Best A–Z Archival Dividers",
      title: "Archival Polypropylene Vinyl Record Dividers (26-Piece A–Z Set)",
      subtitle:
        "Acid-free 30 mil high-density polyethylene tabs that add minimal shelf bulk while keeping single and double LPs fast to browse.",
      specs: [
        "12.5 in × 13.0 in profile leaves clean protruding index tab",
        "Ultra-slim 0.03 in thickness adds under 0.8 in across all 26 letters",
        "Write-on or adhesive label compatible for genre or artist sorting",
      ],
      queryUS: "vinyl record dividers A to Z archival polypropylene",
      queryES: "separadores discos vinilo A Z organizador",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "hardwood-vinyl-dividers",
      cluster: "vinyl-record-dividers-organization",
      badge: "Best Wooden Shelf Dividers",
      title: "Laser-Engraved Solid Wood A–Z Vinyl Record Shelf Dividers",
      subtitle:
        "Double-sided birch or walnut index tabs that read cleanly both vertically inside cube shelves and horizontally in flip crates.",
      specs: [
        "Dual-orientation engraving for cube shelves or top-loading bins",
        "Smooth beveled edges protect delicate 3 mil and 4 mil outer sleeves",
        "14.0 in tall tab clearance—verify bay height before ordering",
      ],
      queryUS: "wooden vinyl record dividers A to Z engraved",
      queryES: "separadores madera discos vinilo A Z",
      ctaLabel: "View on Amazon",
    },
  ],
  "outer-record-sleeves-gatefold": [
    {
      id: "invest-in-vinyl-3mil-outer",
      cluster: "outer-record-sleeves-gatefold",
      badge: "Best Value 3 Mil Outer Sleeves",
      title: "Invest In Vinyl 100-Pack 3 Mil Archival Outer LP Sleeves",
      subtitle:
        "Crystal-clear acid-free polyethylene outer covers sized at 12.75 × 12.75 inches for standard single LPs and slim gatefolds.",
      specs: [
        "3 mil thickness adds only ~0.006 in (0.15 mm) per sleeved record",
        "Flush open top without sticky flap for fast shelf extraction",
        "Archival-grade virgin polyethylene prevents clouding and yellowing",
      ],
      queryUS: "Invest In Vinyl 3 mil outer record sleeves 100 pack",
      queryES: "fundas exteriores discos vinilo 3 mil 100 unidades",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "big-fudge-gatefold-outer",
      cluster: "outer-record-sleeves-gatefold",
      badge: "Best Oversize Gatefold Sleeves",
      title: "Oversize 4 Mil Dual-Pocket & Thick Gatefold Outer LP Sleeves",
      subtitle:
        "Extra-wide 13.0-inch archival sleeves built for heavy 180g tip-on double LPs, triple gatefolds, and Stoughton jackets.",
      specs: [
        "Fits thick 2LP gatefolds and allows storing discs behind the jacket",
        "4 mil high-clarity polypropylene resists seam splits during filing",
        "Eliminates tight binding that tears fragile vintage jacket spines",
      ],
      queryUS: "oversize gatefold vinyl outer record sleeves 4 mil 13 inch",
      queryES: "fundas exteriores vinilo gatefold doble lp gruesas",
      ctaLabel: "View on Amazon",
    },
  ],
  "anti-static-inner-sleeves": [
    {
      id: "mofi-original-master-sleeves",
      cluster: "anti-static-inner-sleeves",
      badge: "Audiophile Gold Standard",
      title: "Mobile Fidelity Sound Lab Original Master Anti-Static Inner Sleeves (50-Pack)",
      subtitle:
        "3-ply archival HDPE + rice-paper core inner sleeves that eliminate paper scuffing and static cling without swelling tight jackets.",
      specs: [
        "Anti-static HDPE interior keeps dust off 180g and vintage grooves",
        "Translucent rice-paper backing provides rigidity for snag-free insertion",
        "Zero acid migration—safe for decades of archival vertical storage",
      ],
      queryUS: "Mobile Fidelity Original Master anti static inner record sleeves 50",
      queryES: "fundas interiores antiestaticas vinilo papel arroz 50",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "sample-shelf-space-measurement": [
    {
      id: "digital-caliper-tape-kit",
      cluster: "sample-shelf-space-measurement",
      badge: "Precision Measuring Essential",
      title: "6-Inch Stainless Steel Digital Caliper & Dual-Scale Tape Measure",
      subtitle:
        "Measure 10–25 sleeved records to the nearest 0.1 mm or 1/16 inch to feed exact empirical density into your shelf plan.",
      specs: [
        "Instant inch / millimeter conversion for sample thickness checks",
        "Zero-tare function measures single vs gatefold jacket deltas",
        "Essential for checking internal cube heights before buying dividers",
      ],
      queryUS: "digital caliper inch mm stainless steel 6 inch",
      queryES: "pie de rey digital acero inoxidable pulgadas milimetros",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "shelf-weight-load-archival-care": [
    {
      id: "heavy-duty-vinyl-bookends",
      cluster: "shelf-weight-load-archival-care",
      badge: "Anti-Warp Vertical Support",
      title: "Heavy-Gauge Steel Vinyl Record Bookends & Cube Backstop Spacers",
      subtitle:
        "Keep half-full record shelves strictly vertical at 90 degrees to prevent vinyl warping and keep spines flush at the front edge.",
      specs: [
        "Non-slip silicone base holds 40+ lbs of leaning LPs upright",
        "10-inch tall steel blade distributes pressure evenly across jackets",
        "Prevents warped discs on partially filled growth bays",
      ],
      queryUS: "heavy duty metal vinyl record bookends tall 10 inch",
      queryES: "sujetalibros metalico resistente discos vinilo",
      ctaLabel: "Check Price on Amazon",
    },
  ],
};

export function getCatalogForCluster(cluster: string): AmazonProductItem[] {
  return (
    AMAZON_CATALOG[cluster] || AMAZON_CATALOG["vinyl-storage-furniture-shelving"]
  );
}
