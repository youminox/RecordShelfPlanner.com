#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for RecordShelfPlanner.com
 * Exact totals: 50 transactional (requiresImage: true, minWords: 1100)
 *             + 1,500 informational (requiresImage: false, minWords: 850)
 *             = 1,550 unique, zero-cannibalization, zero-orphan entries.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
const OUT_PATH = path.join(DATA_DIR, "seo-plan.json");

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function fitTitle(raw, fallbackSuffix = "Guide") {
  let t = raw.replace(/\s+/g, " ").trim();
  if (t.length > 60) {
    t = t.slice(0, 60).replace(/\s+\S*$/, "").trim();
  }
  if (t.length < 50) {
    const pad = ` — ${fallbackSuffix}`;
    if ((t + pad).length <= 60) t += pad;
    else if ((t + " | LP Math").length <= 60) t += " | LP Math";
  }
  return t;
}

function fitMeta(raw) {
  let m = raw.replace(/\s+/g, " ").trim();
  if (m.length > 155) {
    m = m.slice(0, 154).replace(/\s+\S*$/, "").trim();
    if (!m.endsWith(".")) m += ".";
  }
  if (m.length < 140) {
    const extra = " Measured for sleeved single and double gatefold LPs.";
    if ((m + extra).length <= 155) m += extra;
    else {
      const shortExtra = " Built for real sleeved LP stacks.";
      if ((m + shortExtra).length <= 155) m += shortExtra;
    }
  }
  return m;
}

// ============================================================================
// 50 HAND-CRAFTED, ORTHOGONAL TRANSACTIONAL PAGES (exact counts per cluster)
// ============================================================================
const TRANSACTIONAL_SPECS = [
  // Cluster 1: vinyl-storage-furniture-shelving (12)
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-4-cube-vinyl-record-storage-shelves",
    primaryKeyword: "best 4-cube vinyl record storage shelves",
    title: "Best 4-Cube Vinyl Record Storage Shelves for 180+ LPs",
    metaDescription: "Compare the strongest 4-cube vinyl record storage shelves tested for 13-inch internal clearance, double gatefold depth, and real sleeved LP load ratings.",
    amazonProductFocus: "4 cube vinyl record storage shelf 13 inch",
    uniqueVisualBrief: "Editorial photo of a 4-cube walnut vinyl record shelf filled with upright sleeved LPs beside a sunlit window",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-8-cube-vinyl-record-shelving-units",
    primaryKeyword: "best 8-cube vinyl record shelving units",
    title: "Best 8-Cube Vinyl Record Shelving Units for 350–450 LPs",
    metaDescription: "Hands-on comparison of heavy-duty 8-cube vinyl record organizers built to hold 350 to 450 sleeved single and double gatefold LPs without shelf sag.",
    amazonProductFocus: "8 cube vinyl record storage organizer heavy duty",
    uniqueVisualBrief: "Wide interior shot of a horizontal 8-cube matte oak vinyl record shelving unit loaded with neatly aligned sleeved albums",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-solid-wood-vinyl-record-storage-cabinets",
    primaryKeyword: "best solid wood vinyl record storage cabinets",
    title: "Best Solid Wood Vinyl Record Storage Cabinets Reviewed",
    metaDescription: "Compare solid walnut, oak, and birch vinyl record cabinets engineered with vertical dividers and zero-sag joinery for heavy 180g LP collections.",
    amazonProductFocus: "solid wood vinyl record storage cabinet",
    uniqueVisualBrief: "Warm documentary photograph of a handcrafted solid walnut vinyl storage cabinet with brass pulls in a living room",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-heavy-duty-steel-vinyl-record-racks",
    primaryKeyword: "best heavy duty steel vinyl record racks",
    title: "Best Heavy-Duty Steel Vinyl Record Racks for 500+ LPs",
    metaDescription: "Tested tubular steel and powder-coated metal vinyl record racks supporting 35+ lbs per linear foot with open airflow and zero particleboard deflection.",
    amazonProductFocus: "heavy duty metal vinyl record storage rack 500 lp",
    uniqueVisualBrief: "Architectural shot of a matte black powder-coated steel vinyl record rack holding dense rows of sleeved LPs",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-flip-through-record-store-style-bins",
    primaryKeyword: "best flip-through record store style storage bins",
    title: "Best Flip-Through Record Store Style Vinyl Bins",
    metaDescription: "Compare front-facing record store style flip bins that display full 12-inch album artwork while protecting 3 mil and 4 mil sleeved jackets from lean.",
    amazonProductFocus: "record store style flip through vinyl storage bin",
    uniqueVisualBrief: "Three-quarter view of a natural birch record-store flip-through bin displaying upright vinyl covers in a listening room",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-modular-stackable-vinyl-record-cubes",
    primaryKeyword: "best modular stackable vinyl record storage cubes",
    title: "Best Modular Stackable Vinyl Record Cubes for Growth",
    metaDescription: "Expand your vinyl shelving one cube at a time: top modular stackable record boxes compared for interlocking stability, internal height, and weight load.",
    amazonProductFocus: "modular stackable vinyl record storage cube",
    uniqueVisualBrief: "Medium angle photo of interlocking modular plywood vinyl record cubes stacked in a stepped configuration",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-narrow-vinyl-record-shelves-small-apartments",
    primaryKeyword: "best narrow vinyl record shelves for small apartments",
    title: "Best Narrow Vinyl Record Shelves for Small Apartments",
    metaDescription: "Space-saving vertical vinyl storage towers under 18 inches wide that hold 120 to 250 sleeved LPs cleanly in tight apartment corners and alcoves.",
    amazonProductFocus: "narrow vertical vinyl record storage tower apartment",
    uniqueVisualBrief: "Eye-level shot of a tall narrow vertical vinyl storage tower tucked neatly into a bright apartment corner",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-budget-vinyl-record-shelves-under-150",
    primaryKeyword: "best budget vinyl record shelves under 150",
    title: "Best Budget Vinyl Record Shelves Under $150 Tested",
    metaDescription: "Affordable vinyl record shelving under $150 that won't bow under 200+ sleeved LPs—real internal bay heights, panel thicknesses, and bracing tips.",
    amazonProductFocus: "vinyl record storage shelf under 150",
    uniqueVisualBrief: "Bright natural-light photo of a clean budget-friendly laminated cube vinyl shelf filled with colorful LP spines",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-1000-lp-vinyl-record-wall-shelving-systems",
    primaryKeyword: "best 1000 lp vinyl record wall shelving systems",
    title: "Best 1,000-LP Vinyl Record Wall Shelving Systems",
    metaDescription: "High-capacity wall shelving systems built for 1,000+ sleeved single and double LPs, compared for stud anchoring, span bracing, and linear foot cost.",
    amazonProductFocus: "large 1000 lp vinyl record shelving system",
    uniqueVisualBrief: "Wide architectural view of a floor-to-ceiling modular wall shelving system filled with over 1,000 organized vinyl records",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-enclosed-door-vinyl-record-cabinets",
    primaryKeyword: "best enclosed door vinyl record storage cabinets",
    title: "Best Enclosed Door Vinyl Cabinets for Dust & Pet Care",
    metaDescription: "Compare enclosed vinyl storage cabinets with sliding, hinged, and louvered doors that shield sleeved LPs from dust, sunlight, and pets.",
    amazonProductFocus: "enclosed sliding door vinyl record storage cabinet",
    uniqueVisualBrief: "Interior shot of a mid-century walnut vinyl cabinet with one sliding slatted door open revealing sleeved LPs",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "best-wall-mounted-vinyl-record-display-ledges",
    primaryKeyword: "best wall mounted vinyl record display ledges",
    title: "Best Wall-Mounted Vinyl Record Display Ledges",
    metaDescription: "Compare solid wood, clear acrylic, and steel wall-mounted vinyl ledges built to hold heavy 180g double gatefolds securely without lip slippage.",
    amazonProductFocus: "wall mounted vinyl record display shelf ledge",
    uniqueVisualBrief: "Clean gallery-wall photograph of three solid walnut display ledges holding upright vinyl jackets above a console",
  },
  {
    cluster: "vinyl-storage-furniture-shelving",
    slug: "kallax-vs-better-homes-vinyl-cube-shelf-comparison",
    primaryKeyword: "kallax vs better homes vinyl cube shelf comparison",
    title: "KALLAX vs Better Homes Cube Shelves for Vinyl Records",
    metaDescription: "Direct structural comparison of IKEA KALLAX vs Better Homes & Gardens cube organizers for sleeved LP capacity, internal dimensions, and load limits.",
    amazonProductFocus: "better homes and gardens 8 cube vinyl record shelf",
    uniqueVisualBrief: "Close-up architectural angle comparing thick cube shelf partitions packed neatly with sleeved vinyl record spines",
  },

  // Cluster 2: turntable-stands-media-consoles (6)
  {
    cluster: "turntable-stands-media-consoles",
    slug: "best-mid-century-turntable-stands-vinyl-storage",
    primaryKeyword: "best mid century turntable stands with vinyl storage",
    title: "Best Mid-Century Turntable Stands With Vinyl Storage",
    metaDescription: "Top mid-century walnut and oak turntable stands with lower vertical record bays, verified for turntable footprint, cable routing, and 150+ LP capacity.",
    amazonProductFocus: "mid century modern turntable stand vinyl storage",
    uniqueVisualBrief: "Warm living room shot of a mid-century walnut turntable stand with a belt-drive turntable on top and LPs below",
  },
  {
    cluster: "turntable-stands-media-consoles",
    slug: "best-wide-turntable-consoles-for-receiver-and-lps",
    primaryKeyword: "best wide turntable consoles for receiver and lps",
    title: "Best Wide Turntable Consoles for Receivers & 250+ LPs",
    metaDescription: "Compare wide audiophile media consoles with ventilated amplifier shelves, 20-inch turntable decks, and reinforced vertical vinyl storage cubbies.",
    amazonProductFocus: "wide vinyl record player console with receiver shelf",
    uniqueVisualBrief: "Wide listening room photograph of a long oak media console holding a turntable, silver stereo receiver, and four LP bays",
  },
  {
    cluster: "turntable-stands-media-consoles",
    slug: "best-compact-turntable-stands-under-24-inches",
    primaryKeyword: "best compact turntable stands under 24 inches wide",
    title: "Best Compact Turntable Stands Under 24 Inches Wide",
    metaDescription: "Small-footprint turntable stands under 24 inches wide that still fit standard 18-inch dust covers and 80 to 140 sleeved records underneath.",
    amazonProductFocus: "compact narrow turntable stand with record storage",
    uniqueVisualBrief: "Cozy apartment nook photo showing a compact 22-inch steel-and-wood turntable stand holding 100 sleeved LPs",
  },
  {
    cluster: "turntable-stands-media-consoles",
    slug: "best-vibration-isolated-audiophile-turntable-racks",
    primaryKeyword: "best vibration isolated audiophile turntable racks",
    title: "Best Vibration-Isolated Audiophile Turntable Racks",
    metaDescription: "Heavy steel and spiked-foot audiophile turntable racks engineered to stop footfall skips on suspended wood floors while storing 150+ LPs.",
    amazonProductFocus: "audiophile steel turntable rack vibration isolation",
    uniqueVisualBrief: "Low-angle detail shot of a heavy matte-black steel audio rack with isolation spikes, turntable, and upright records",
  },
  {
    cluster: "turntable-stands-media-consoles",
    slug: "best-corner-turntable-stands-with-lp-storage",
    primaryKeyword: "best corner turntable stands with vinyl storage",
    title: "Best Corner Turntable Stands With Vinyl LP Storage",
    metaDescription: "Triangular and angled corner turntable stands that reclaim dead living-room corners while fitting 12.75-inch sleeved records and speakers.",
    amazonProductFocus: "corner turntable stand vinyl record storage",
    uniqueVisualBrief: "Natural-light shot of an angled wood corner turntable cabinet with sleeved vinyl records neatly arranged below",
  },
  {
    cluster: "turntable-stands-media-consoles",
    slug: "best-turntable-stands-for-bookshelf-speakers",
    primaryKeyword: "best turntable stands with bookshelf speaker space",
    title: "Best Wide Turntable Stands for Powered Speakers & LPs",
    metaDescription: "Extra-wide turntable consoles allowing decoupled speaker placement or flanking stand layouts alongside 200 to 300 sleeved vinyl albums.",
    amazonProductFocus: "extra wide turntable stand for speakers and vinyl",
    uniqueVisualBrief: "Symmetrical editorial view of a wide walnut console with a turntable centered, isolation pads, and organized LP shelves",
  },

  // Cluster 3: record-carrying-cases-crates (9)
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-heavy-duty-vinyl-record-flight-cases",
    primaryKeyword: "best heavy duty vinyl record flight cases",
    title: "Best Heavy-Duty Vinyl Record Flight Cases for 70–100 LPs",
    metaDescription: "Compare foam-lined aluminum flight cases built for moving and gigging with 70 to 100 sleeved single and double gatefold LPs without corner dings.",
    amazonProductFocus: "heavy duty aluminum vinyl record flight case 100 lp",
    uniqueVisualBrief: "Studio-lit documentary shot of an open aluminum-trimmed vinyl flight case filled with foam-protected sleeved LPs",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-wooden-vinyl-record-storage-crates",
    primaryKeyword: "best wooden vinyl record storage crates",
    title: "Best Wooden Vinyl Record Storage Crates (50–75 LP)",
    metaDescription: "Solid pine, bamboo, and hardwood vinyl crates compared for true 13.5-inch interior width, smooth anti-snag slats, and stackable load strength.",
    amazonProductFocus: "solid wood vinyl record storage crate 50 lp",
    uniqueVisualBrief: "Warm overhead three-quarter photograph of two stackable natural wood vinyl crates filled with sleeved records",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-stackable-plastic-vinyl-storage-boxes",
    primaryKeyword: "best stackable plastic vinyl record storage boxes",
    title: "Best Stackable Plastic & Archival Vinyl Storage Boxes",
    metaDescription: "Water-resistant, lidded plastic and archival corrugated vinyl record boxes compared for closet stacking, basement humidity protection, and moving.",
    amazonProductFocus: "stackable lidded plastic vinyl record storage box",
    uniqueVisualBrief: "Clean closet interior photo showing translucent heavy-duty lidded vinyl storage boxes stacked neatly on the floor",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-padded-dj-vinyl-record-bags",
    primaryKeyword: "best padded dj vinyl record bags for 50 lps",
    title: "Best Padded DJ Vinyl Record Bags for 40–60 LPs",
    metaDescription: "Weather-resistant padded vinyl shoulder bags and backpacks tested for corner reinforcement, shoulder strap comfort, and sleeved 12-inch capacity.",
    amazonProductFocus: "padded dj vinyl record bag 50 lp",
    uniqueVisualBrief: "Candid shot of a rugged matte-black padded DJ vinyl bag resting on a wooden studio bench with sleeved LPs peeking out",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-rolling-vinyl-record-trolley-cases",
    primaryKeyword: "best rolling vinyl record trolley cases with wheels",
    title: "Best Rolling Vinyl Record Trolley Cases for Heavy Loads",
    metaDescription: "Wheeled vinyl record cases and telescoping-handle trolleys built to haul 50 to 90 LPs (35–55 lbs) smoothly across stairs, curbs, and venues.",
    amazonProductFocus: "rolling vinyl record trolley bag with wheels",
    uniqueVisualBrief: "Eye-level shot of a wheeled hardshell vinyl trolley case with telescoping handle extended beside a hardwood floor",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-fireproof-waterproof-vinyl-record-storage-cases",
    primaryKeyword: "best fireproof waterproof vinyl record storage cases",
    title: "Best Fireproof & Waterproof Vinyl Record Storage Cases",
    metaDescription: "Compare silicone-coated fire-resistant and sealed waterproof vinyl record boxes designed to protect rare first pressings and valuable box sets.",
    amazonProductFocus: "fireproof waterproof vinyl record storage box",
    uniqueVisualBrief: "Close-up editorial shot of a sleek charcoal fire-resistant zippered vinyl storage box with metal lock on a closet shelf",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-moving-boxes-for-vinyl-record-collections",
    primaryKeyword: "best moving boxes for vinyl record collections",
    title: "Best Double-Wall Moving Boxes for Vinyl Collections",
    metaDescription: "Double-wall corrugated 13×13×13 vinyl moving boxes and reinforced bankers boxes tested to prevent bottom blowouts under 40-pound LP stacks.",
    amazonProductFocus: "heavy duty double wall vinyl record moving boxes",
    uniqueVisualBrief: "Bright apartment floor photograph of heavy-duty double-wall kraft vinyl moving boxes packed upright with sleeved LPs",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "best-7-inch-45-rpm-record-carrying-cases",
    primaryKeyword: "best 7 inch 45 rpm record carrying cases",
    title: "Best 7-Inch 45 RPM Vinyl Record Cases & Storage Boxes",
    metaDescription: "Compare aluminum flight cases, wood boxes, and archival bins sized specifically for 7-inch 45 RPM singles in poly sleeves and jukebox sleeves.",
    amazonProductFocus: "7 inch 45 rpm vinyl record carrying case",
    uniqueVisualBrief: "Tight 50mm shot of a compact aluminum 7-inch 45 RPM record case open on a walnut table displaying colorful single sleeves",
  },
  {
    cluster: "record-carrying-cases-crates",
    slug: "aluminum-flight-case-vs-wood-vinyl-crate",
    primaryKeyword: "aluminum flight case vs wooden vinyl record crate",
    title: "Aluminum Flight Case vs Wood Vinyl Crate: Real Guide",
    metaDescription: "Side-by-side comparison of aluminum flight cases vs wooden crates on weight per LP, impact protection, stackability, and everyday living-room access.",
    amazonProductFocus: "vinyl record flight case vs wooden crate",
    uniqueVisualBrief: "Side-by-side studio comparison photograph of a black aluminum vinyl flight case next to a slatted solid oak record crate",
  },

  // Cluster 4: vinyl-record-dividers-organization (6)
  {
    cluster: "vinyl-record-dividers-organization",
    slug: "best-wooden-az-vinyl-record-dividers",
    primaryKeyword: "best wooden a to z vinyl record dividers",
    title: "Best Wooden A–Z Vinyl Record Dividers for Cube Shelves",
    metaDescription: "Compare laser-engraved birch, walnut, and oak A–Z vinyl dividers on tab visibility, thickness footprint, and vertical vs horizontal orientation.",
    amazonProductFocus: "wooden A to Z vinyl record dividers",
    uniqueVisualBrief: "Close-up editorial photograph of smooth laser-cut birch wood record dividers separating sleeved LPs inside a walnut cube",
  },
  {
    cluster: "vinyl-record-dividers-organization",
    slug: "best-archival-polypropylene-vinyl-record-dividers",
    primaryKeyword: "best archival plastic vinyl record dividers",
    title: "Best Archival Polypropylene Vinyl Record Dividers",
    metaDescription: "Ultra-thin 30 mil acid-free polypropylene record dividers that consume under 0.8 inches across 26 letters while resisting bends and cracking.",
    amazonProductFocus: "archival polypropylene vinyl record dividers 25 pack",
    uniqueVisualBrief: "Clean high-angle shot of crisp white archival polypropylene divider tabs organizing sleeved albums in a storage crate",
  },
  {
    cluster: "vinyl-record-dividers-organization",
    slug: "best-acrylic-vinyl-record-dividers",
    primaryKeyword: "best clear and black acrylic vinyl record dividers",
    title: "Best Acrylic Vinyl Record Dividers for Modern Shelves",
    metaDescription: "Compare frosted, clear, and matte-black acrylic vinyl dividers for clean minimalist indexing, smooth non-snag edges, and cube bay clearance.",
    amazonProductFocus: "acrylic vinyl record dividers A to Z",
    uniqueVisualBrief: "Minimalist shot of sleek matte-black acrylic record dividers protruding neatly from a row of sleeved vinyl spines",
  },
  {
    cluster: "vinyl-record-dividers-organization",
    slug: "best-genre-and-custom-label-vinyl-dividers",
    primaryKeyword: "best genre and custom label vinyl record dividers",
    title: "Best Genre & Custom-Label Vinyl Record Dividers",
    metaDescription: "Blank write-on, chalk-label, and customizable genre dividers for collectors sorting Jazz, Rock, Soul, Soundtracks, and recent acquisitions.",
    amazonProductFocus: "customizable genre vinyl record dividers blank tabs",
    uniqueVisualBrief: "Natural-light view of customizable neutral-toned record dividers separating distinct genre sections on an oak shelf",
  },
  {
    cluster: "vinyl-record-dividers-organization",
    slug: "best-horizontal-cube-shelf-vinyl-dividers",
    primaryKeyword: "best horizontal cube shelf vinyl record dividers",
    title: "Best Horizontal-Tab Dividers for KALLAX Cube Shelves",
    metaDescription: "Side-tab vinyl dividers built specifically for front-facing cube shelves where top tabs are hidden by the upper shelf panel.",
    amazonProductFocus: "horizontal side tab vinyl record dividers for kallax",
    uniqueVisualBrief: "Straight-on view of a cube vinyl shelf with clean side-protruding wooden divider tabs visible along the front edge",
  },
  {
    cluster: "vinyl-record-dividers-organization",
    slug: "wood-vs-plastic-vinyl-record-dividers-compared",
    primaryKeyword: "wood vs plastic vinyl record dividers comparison",
    title: "Wood vs Plastic Vinyl Record Dividers: Space & Wear",
    metaDescription: "Compare 3 mm wooden dividers against 0.8 mm polypropylene tabs on cumulative shelf-inch loss, outer sleeve snag risk, and long-term durability.",
    amazonProductFocus: "vinyl record dividers wood vs polypropylene",
    uniqueVisualBrief: "Macro documentary comparison of a thin white polypropylene divider beside a thicker beveled hardwood divider among LPs",
  },

  // Cluster 5: outer-record-sleeves-gatefold (7)
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "best-3-mil-outer-vinyl-record-sleeves",
    primaryKeyword: "best 3 mil outer vinyl record sleeves",
    title: "Best 3 Mil Outer Vinyl Record Sleeves (100–500 Packs)",
    metaDescription: "Tested 3 mil archival polyethylene and polypropylene outer sleeves that maximize clarity and shelf density while protecting single LPs from ring wear.",
    amazonProductFocus: "3 mil outer vinyl record sleeves 100 pack archival",
    uniqueVisualBrief: "Crisp daylight close-up of crystal-clear 3 mil outer poly sleeves fitted smoothly over upright single LP jackets",
  },
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "best-4-mil-heavy-duty-outer-record-sleeves",
    primaryKeyword: "best 4 mil heavy duty outer record sleeves",
    title: "Best 4 Mil Heavy-Duty Outer Record Sleeves Reviewed",
    metaDescription: "Extra-rigid 4 mil outer LP sleeves compared for tear resistance, optical clarity, and how much extra linear shelf space 100 sleeves add.",
    amazonProductFocus: "4 mil heavy duty outer vinyl record sleeves",
    uniqueVisualBrief: "Hands sliding a glossy vinyl jacket into a crystal-clear heavy 4 mil archival outer sleeve on a wooden turntable table",
  },
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "best-oversize-outer-sleeves-for-double-gatefold-lps",
    primaryKeyword: "best oversize outer sleeves for double gatefold lps",
    title: "Best Oversize Outer Sleeves for Double Gatefold LPs",
    metaDescription: "13-inch and 13.25-inch archival outer sleeves engineered for thick 180g Stoughton tip-on gatefolds, triple LPs, and behind-the-jacket disc storage.",
    amazonProductFocus: "oversize 13 inch gatefold vinyl outer sleeves",
    uniqueVisualBrief: "Detailed angle showing a thick double gatefold 180g vinyl album sliding effortlessly into an oversized clear outer sleeve",
  },
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "best-dual-pocket-gatefold-outer-record-sleeves",
    primaryKeyword: "best dual pocket gatefold outer record sleeves",
    title: "Best Dual-Pocket Outer Sleeves for Gatefold Albums",
    metaDescription: "Compare dual-pocket and wrap-around gatefold outer sleeves that let you open fold-out artwork freely while keeping discs isolated in a rear pocket.",
    amazonProductFocus: "dual pocket gatefold vinyl outer record sleeves",
    uniqueVisualBrief: "Overhead studio photo of an open double gatefold jacket protected inside a clear wrap-around dual-pocket outer sleeve",
  },
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "best-resealable-flap-outer-vinyl-sleeves",
    primaryKeyword: "best resealable flap outer vinyl record sleeves",
    title: "Best Resealable Flap Outer Vinyl Sleeves (Safe Adhesive)",
    metaDescription: "Archival resealable outer LP sleeves with body-mounted adhesive strips that seal out dust without ever sticking to vintage cardboard covers.",
    amazonProductFocus: "resealable outer vinyl record sleeves body adhesive",
    uniqueVisualBrief: "Macro 85mm photograph showing the crystal-clear folded flap of a resealable archival sleeve on a vinyl record",
  },
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "best-box-set-outer-vinyl-record-sleeves",
    primaryKeyword: "best box set outer vinyl record sleeves",
    title: "Best Outer Sleeves for Multi-LP Vinyl Box Sets",
    metaDescription: "Compare extra-wide 14-inch to 15-inch gusseted and oversized outer poly sleeves built for 3-LP, 5-LP, and 1-inch-thick audiophile box sets.",
    amazonProductFocus: "vinyl box set outer protective sleeves oversized",
    uniqueVisualBrief: "Editorial shelf shot of thick multi-LP vinyl box sets wrapped in clean fitted archival outer sleeves",
  },
  {
    cluster: "outer-record-sleeves-gatefold",
    slug: "polypropylene-vs-polyethylene-outer-record-sleeves",
    primaryKeyword: "polypropylene vs polyethylene outer record sleeves",
    title: "Polypropylene vs Polyethylene Outer Sleeves: Clarity",
    metaDescription: "Material comparison of BOPP/CPP polypropylene vs LDPE/HDPE polyethylene outer sleeves on clarity, seam splits, sliding friction, and archival life.",
    amazonProductFocus: "BOPP polypropylene vs polyethylene outer record sleeves",
    uniqueVisualBrief: "Side-by-side optical comparison of a glass-clear polypropylene outer sleeve next to a soft-sheen polyethylene sleeve",
  },

  // Cluster 6: anti-static-inner-sleeves (6)
  {
    cluster: "anti-static-inner-sleeves",
    slug: "best-rice-paper-anti-static-inner-record-sleeves",
    primaryKeyword: "best rice paper anti static inner record sleeves",
    title: "Best Rice-Paper Anti-Static Inner Record Sleeves",
    metaDescription: "Compare 3-ply HDPE rice-paper master sleeves (MoFi, Invest In Vinyl, Hudson Hi-Fi) for static reduction, rigidity, and tight single-jacket fit.",
    amazonProductFocus: "rice paper anti static inner vinyl record sleeves",
    uniqueVisualBrief: "Clean close-up of a glossy black 180g LP being gently placed into a translucent 3-ply rice-paper anti-static inner sleeve",
  },
  {
    cluster: "anti-static-inner-sleeves",
    slug: "best-round-bottom-japanese-inner-record-sleeves",
    primaryKeyword: "best round bottom japanese inner record sleeves",
    title: "Best Round-Bottom Anti-Static Inner Record Sleeves",
    metaDescription: "Ultra-slim Japanese-style U-shaped round-bottom HDPE inner sleeves that slide effortlessly inside printed lyric inner sleeves without bulk.",
    amazonProductFocus: "round bottom japanese anti static inner record sleeves",
    uniqueVisualBrief: "Overhead shot of a curved round-bottom archival inner sleeve resting neatly beside a printed vinyl lyric insert",
  },
  {
    cluster: "anti-static-inner-sleeves",
    slug: "best-poly-lined-paper-inner-record-sleeves",
    primaryKeyword: "best poly lined paper inner record sleeves",
    title: "Best Poly-Lined Archival Paper Inner Record Sleeves",
    metaDescription: "Heavyweight acid-free black and white paper inner sleeves lined with anti-static HDPE film for rigid standing support inside loose vintage jackets.",
    amazonProductFocus: "poly lined archival paper inner record sleeves",
    uniqueVisualBrief: "Editorial photo of crisp matte-black poly-lined archival paper inner sleeves arranged next to a turntable platter",
  },
  {
    cluster: "anti-static-inner-sleeves",
    slug: "best-bulk-inner-and-outer-vinyl-sleeve-combo-packs",
    primaryKeyword: "best bulk inner and outer vinyl sleeve combo packs",
    title: "Best Bulk Inner + Outer Vinyl Sleeve Combo Packs",
    metaDescription: "Cost-per-record analysis of 100 to 500-piece inner and outer archival sleeve bundles for re-sleeving an entire vinyl library cleanly.",
    amazonProductFocus: "vinyl record inner and outer sleeve combo pack 200",
    uniqueVisualBrief: "Organized collector desk showing neat stacks of anti-static inner sleeves paired with crystal-clear outer poly sleeves",
  },
  {
    cluster: "anti-static-inner-sleeves",
    slug: "best-7-inch-and-10-inch-anti-static-inner-sleeves",
    primaryKeyword: "best 7 inch and 10 inch anti static inner sleeves",
    title: "Best 7-Inch & 10-Inch Anti-Static Inner Record Sleeves",
    metaDescription: "Archival HDPE and poly-lined paper inner sleeves tailored for 7-inch 45 RPM singles and 10-inch EPs without folding or corner overhang.",
    amazonProductFocus: "7 inch 10 inch anti static inner record sleeves",
    uniqueVisualBrief: "Close-up of 7-inch and 10-inch black vinyl records nestled inside fitted archival anti-static inner sleeves",
  },
  {
    cluster: "anti-static-inner-sleeves",
    slug: "mofi-master-sleeves-vs-hudson-hifi-inner-sleeves",
    primaryKeyword: "mofi master sleeves vs hudson hifi inner sleeves",
    title: "MoFi Master Sleeves vs Hudson Hi-Fi Inner Sleeves",
    metaDescription: "Direct comparison of Mobile Fidelity Original Master vs Hudson Hi-Fi anti-static inner sleeves on film thickness, seam strength, and bulk pricing.",
    amazonProductFocus: "Mobile Fidelity vs Hudson Hi-Fi anti static inner sleeves",
    uniqueVisualBrief: "Macro detail shot comparing two translucent rice-paper anti-static inner sleeves side by side under neutral light",
  },

  // Cluster 7: sample-shelf-space-measurement (2)
  {
    cluster: "sample-shelf-space-measurement",
    slug: "best-digital-calipers-and-rulers-for-vinyl-sampling",
    primaryKeyword: "best digital calipers and rulers for vinyl sampling",
    title: "Best Digital Calipers & Rulers for Vinyl Shelf Math",
    metaDescription: "Precision stainless steel calipers, dual-scale tape measures, and framing squares for measuring 10-to-25 record samples and internal shelf cubes.",
    amazonProductFocus: "digital caliper and dual scale tape measure inch mm",
    uniqueVisualBrief: "Documentary close-up of a stainless steel ruler and digital caliper measuring the spine width of a 20-record sleeved stack",
  },
  {
    cluster: "sample-shelf-space-measurement",
    slug: "best-vinyl-shelf-backstop-spacer-kits",
    primaryKeyword: "best vinyl record shelf backstop spacer kits",
    title: "Best Vinyl Shelf Backstop & Depth Spacer Kits (KALLAX)",
    metaDescription: "Keep 12.375-inch vinyl jackets aligned flush at the front of 15.3-inch deep cube shelves using wooden backstops, pool-noodle alternatives, and rods.",
    amazonProductFocus: "kallax vinyl record shelf backstop spacer bar",
    uniqueVisualBrief: "Architectural side-angle photo of a clean wooden depth backstop bar keeping LP spines perfectly flush at a cube edge",
  },

  // Cluster 8: shelf-weight-load-archival-care (2)
  {
    cluster: "shelf-weight-load-archival-care",
    slug: "best-heavy-duty-vinyl-record-bookends",
    primaryKeyword: "best heavy duty vinyl record bookends anti warp",
    title: "Best Heavy-Duty Vinyl Record Bookends to Stop Warping",
    metaDescription: "Tall 10-inch steel and weighted hardwood record bookends that hold partially filled expansion bays upright at 90 degrees without bending.",
    amazonProductFocus: "heavy duty metal vinyl record bookends tall",
    uniqueVisualBrief: "Eye-level listening room shot of a heavy matte-black steel L-bookend holding a half-full growth row of LPs upright",
  },
  {
    cluster: "shelf-weight-load-archival-care",
    slug: "best-hygrometers-and-wall-anchors-for-vinyl-shelves",
    primaryKeyword: "best hygrometers and wall anchors for vinyl shelves",
    title: "Best Hygrometers & Anti-Tip Anchors for Vinyl Shelves",
    metaDescription: "Protect 300-pound record shelves and archival sleeves with stud-rated anti-tip L-brackets and digital hygrometers monitoring 40%–50% RH.",
    amazonProductFocus: "digital hygrometer and heavy duty furniture wall anchor",
    uniqueVisualBrief: "Close-up of a minimalist digital hygrometer resting on a walnut vinyl shelf next to upright archival-sleeved records",
  },
];

// ============================================================================
// 1,500 ORTHOGONAL INFORMATIONAL ARTICLES (exact counts per cluster)
// ============================================================================
const INFO_TARGETS = {
  "vinyl-storage-furniture-shelving": 210,
  "turntable-stands-media-consoles": 175,
  "record-carrying-cases-crates": 190,
  "vinyl-record-dividers-organization": 190,
  "outer-record-sleeves-gatefold": 190,
  "anti-static-inner-sleeves": 185,
  "sample-shelf-space-measurement": 185,
  "shelf-weight-load-archival-care": 175,
};

function generateInformationalItems() {
  const items = [];
  const usedSlugs = new Set(TRANSACTIONAL_SPECS.map((t) => t.slug));
  const usedKeys = new Set(TRANSACTIONAL_SPECS.map((t) => t.primaryKeyword.toLowerCase()));

  function pushItem(cluster, slug, primaryKeyword, title, metaDescription, secondaryKeywords, amazonProductFocus) {
    const cleanSlug = slugify(slug);
    const keyNorm = primaryKeyword.toLowerCase().trim();
    if (usedSlugs.has(cleanSlug) || usedKeys.has(keyNorm)) return false;
    usedSlugs.add(cleanSlug);
    usedKeys.add(keyNorm);
    items.push({
      cluster,
      slug: cleanSlug,
      primaryKeyword: primaryKeyword.trim(),
      secondaryKeywords,
      searchIntentSummary: `Informational vinyl storage & empirical space guide answering "${primaryKeyword.trim()}" without commercial listicle overlap.`,
      title: fitTitle(title, "Vinyl Math"),
      metaDescription: fitMeta(metaDescription),
      amazonProductFocus,
    });
    return true;
  }

  // ---- CLUSTER 1: vinyl-storage-furniture-shelving (210) ----
  {
    const cluster = "vinyl-storage-furniture-shelving";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const cubeCounts = [2, 3, 4, 6, 8, 9, 12, 16, 20, 24];
    const sleeveProfiles = [
      { id: "unsleeved-singles", label: "Unsleeved Single LPs", mm: "4.4 mm", desc: "thin vintage single jackets without outer poly sleeves" },
      { id: "3mil-mixed-lps", label: "3 Mil Sleeved Mixed LPs", mm: "6.0 mm", desc: "mixed single and double LPs in 3 mil polyethylene sleeves" },
      { id: "4mil-gatefolds", label: "4 Mil Sleeved Double Gatefolds", mm: "8.2 mm", desc: "180g double gatefold pressings in 4 mil archival outer sleeves" },
      { id: "dual-pocket-audiophile", label: "Dual-Pocket Audiophile LPs", mm: "9.4 mm", desc: "discs stored behind thick tip-on jackets inside dual-pocket sleeves" },
      { id: "heavy-box-sets-mix", label: "Mixed LPs & Multi-LP Box Sets", mm: "10.5 mm", desc: "collections containing 20% multi-LP box sets and gatefold editions" },
    ];

    for (const cubes of cubeCounts) {
      for (const prof of sleeveProfiles) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `how-many-${prof.id}-fit-in-${cubes}-cube-shelf`,
          `how many ${prof.label.toLowerCase()} fit in a ${cubes}-cube shelf`,
          `How Many ${prof.label} Fit in a ${cubes}-Cube Shelf`,
          `Calculate exact ${cubes}-cube vinyl shelf capacity for ${prof.desc} (~${prof.mm}/LP) including 12% finger-flip slack and load limits.`,
          [`${cubes} cube vinyl capacity`, `${prof.label.toLowerCase()} thickness`, "13.25 inch cube lp count", "vinyl browsing slack"],
          `${cubes} cube vinyl record storage shelf`
        );
        if (ok) count++;
      }
    }

    const bayWidths = [12, 13, 13.25, 14, 15, 16, 18, 20, 22, 24, 28, 30, 32, 36, 42, 48];
    const shelfMaterials = [
      { id: "particleboard-cube", name: "Particleboard Cube", safeNote: "requires vertical dividers every 13–14 inches" },
      { id: "plywood-birch", name: "3/4-Inch Birch Plywood", safeNote: "supports up to 28-inch spans without visible sag" },
      { id: "solid-walnut", name: "Solid Walnut Hardwood", safeNote: "handles 30–36 lb/ft vinyl loads cleanly" },
      { id: "powder-coated-steel", name: "Powder-Coated Steel", safeNote: "eliminates wood creep on wide spans" },
      { id: "bamboo-modular", name: "Laminated Bamboo", safeNote: "high stiffness-to-weight ratio for apartment shelving" },
      { id: "mdf-veneered", name: "Veneered MDF", safeNote: "needs center partition support beyond 18 inches" },
      { id: "solid-oak", name: "Solid White Oak", safeNote: "archival-grade stiffness for 180g double LP rows" },
      { id: "reclaimed-pine", name: "Solid Pine Shelf", safeNote: "requires 1-inch thickness or brackets every 20 inches" },
      { id: "steel-wire-grid", name: "Steel Wire Grid", safeNote: "requires flat acrylic or wood shelf liners under LP bottoms" },
      { id: "floating-bracket-wall", name: "Stud-Anchored Wall Shelf", safeNote: "requires heavy lag bolts into wall studs every 16 inches" },
    ];

    for (const w of bayWidths) {
      for (const mat of shelfMaterials) {
        if (count >= cap) break;
        const wSlug = String(w).replace(".", "-");
        const ok = pushItem(
          cluster,
          `${wSlug}-inch-${mat.id}-vinyl-record-shelf-capacity-and-sag`,
          `${w} inch ${mat.name.toLowerCase()} vinyl record shelf capacity`,
          `${w}-Inch ${mat.name} Vinyl Shelf: Capacity & Sag Guide`,
          `Empirical LP capacity and deflection limits for a ${w}-inch ${mat.name.toLowerCase()} vinyl bay—${mat.safeNote} with sleeved single and double LPs.`,
          [`${w} inch vinyl shelf`, `${mat.name.toLowerCase()} lp load`, "vinyl shelf deflection", "sleeved lp bay width"],
          `${mat.name.toLowerCase()} vinyl record shelf`
        );
        if (ok) count++;
      }
    }
  }

  // ---- CLUSTER 2: turntable-stands-media-consoles (175) ----
  {
    const cluster = "turntable-stands-media-consoles";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const consoleWidths = [20, 24, 28, 32, 36, 40, 44, 48, 54, 60, 66, 72];
    const gearLayouts = [
      { id: "turntable-and-phono-preamp", label: "Turntable & Phono Preamp", note: "leaves maximum lower width for vertical LP cubbies" },
      { id: "turntable-and-integrated-amp", label: "Turntable & Integrated Amp", note: "requires 3.5 inches of top amplifier ventilation" },
      { id: "turntable-and-vintage-receiver", label: "Turntable & Vintage Receiver", note: "needs 17–19 inch cabinet depth for rear RCA plugs" },
      { id: "dual-turntable-dj-setup", label: "Dual Turntable DJ Setup", note: "demands 42+ inches of rigid anti-resonance top deck" },
      { id: "turntable-and-powered-speakers", label: "Turntable & Powered Monitors", note: "needs acoustic isolation pads to prevent feedback" },
      { id: "turntable-cassette-and-cd-deck", label: "Turntable & Multi-Source Stack", note: "uses a dedicated middle component bay above LPs" },
      { id: "turntable-tube-amp-clearance", label: "Turntable & Tube Amplifier", note: "requires open top deck heat dissipation away from vinyl" },
      { id: "turntable-subwoofer-isolation", label: "Turntable Near Floor Subwoofer", note: "requires mass-loaded stand feet and corner separation" },
      { id: "turntable-dust-cover-hinge-wall", label: "Hinged Dust Cover Wall Clearance", note: "requires 3.0 inches behind the deck for 90-degree lid opening" },
      { id: "turntable-cable-grommet-routing", label: "Rear Cable Grommet & Ground Wire", note: "separates AC power cords from sensitive phono leads" },
      { id: "turntable-suspended-wood-floor", label: "Turntable on Suspended Wood Floor", note: "prevents footfall needle skips with wall-braced or spiked racks" },
      { id: "turntable-small-bedroom-nook", label: "Bedroom Vinyl Listening Station", note: "balances 18-inch deck footprint with 100+ sleeved LPs" },
      { id: "turntable-living-room-credenza", label: "Living Room Credenza Layout", note: "splits single LPs and double gatefolds across 3–4 lower bays" },
      { id: "turntable-now-playing-slot", label: "Built-In Now-Playing Jacket Slot", note: "prevents wet-cleaned sleeves from blocking ventilation" },
      { id: "turntable-vertical-partition-spacing", label: "Lower Bay Partition Spacing", note: "keeps console decks flat under 200+ lbs of vinyl" },
    ];

    for (const w of consoleWidths) {
      for (const lay of gearLayouts) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `${w}-inch-vinyl-console-${lay.id}-planning`,
          `${w} inch vinyl console ${lay.label.toLowerCase()} layout`,
          `${w}-Inch Vinyl Console: ${lay.label} Space Guide`,
          `Plan a ${w}-inch turntable console for ${lay.label.toLowerCase()}—${lay.note} while maximizing sleeved single and double LP storage.`,
          [`${w} inch turntable console`, lay.label.toLowerCase(), "vinyl media cabinet depth", "turntable lp storage"],
          `${w} inch turntable stand vinyl storage`
        );
        if (ok) count++;
      }
    }
  }

  // ---- CLUSTER 3: record-carrying-cases-crates (190) ----
  {
    const cluster = "record-carrying-cases-crates";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const recordCounts = [25, 35, 50, 60, 75, 100, 150, 200, 300, 400, 500, 750, 1000];
    const transportScenarios = [
      { id: "apartment-moving-boxes", label: "Apartment Move Box Count", note: "prevents bottom blowouts by capping weight at 35–40 lbs per box" },
      { id: "cross-country-car-trunk", label: "Car Trunk Heat & Packing", note: "keeps records strictly vertical and away from trunk sun heat" },
      { id: "dj-gig-flight-case-weight", label: "DJ Gig Flight Case Weight", note: "calculates real sleeved 12-inch capacity plus aluminum case tare weight" },
      { id: "record-store-haul-crate", label: "Record Store Crate Sizing", note: "leaves 1.5 inches of flip room for browsing new arrivals" },
      { id: "closet-overflow-stacking", label: "Closet Overflow Crate Stacking", note: "caps vertical crate stacks at 3 high to protect bottom frames" },
      { id: "shipping-single-vs-gatefold", label: "Mailers for Single vs Gatefold", note: "requires removing discs from jackets inside outer sleeves to stop seam splits" },
      { id: "basement-waterproof-tote", label: "Basement Humidity Bin Storage", note: "uses gasketed totes with silica packs elevated off concrete slabs" },
      { id: "attic-temperature-risk", label: "Unconditioned Storage Heat Limits", note: "explains why 115°F+ storage warps 180g vinyl inside crates" },
      { id: "airline-carry-on-vinyl-bag", label: "Airline Carry-On Vinyl Limit", note: "fits overhead bin dimensions with 25–35 sleeved LPs under 22 lbs" },
      { id: "record-fair-trolley-load", label: "Record Fair Trolley Load", note: "balances caster durability with 60–80 sleeved albums" },
      { id: "estate-collection-sorting-crates", label: "Sorting Inherited Collections", note: "estimates exact crate count needed before shelving a new estate haul" },
      { id: "wooden-crate-slat-clearance", label: "Wooden Crate Slat Clearance", note: "prevents outer poly sleeves from catching on rough corners" },
      { id: "vinyl-flight-case-foam-padding", label: "Flight Case Foam Compression", note: "measures interior width after 0.5-inch protective foam lining" },
      { id: "double-gatefold-crate-capacity", label: "Double Gatefold Crate Reduction", note: "shows why a '50-LP crate' holds only 32–36 sleeved double gatefolds" },
      { id: "seasonal-rotation-bin-workflow", label: "Now-Playing Crate Rotation", note: "keeps 30–40 active listening LPs separate from archival shelves" },
    ];

    for (const n of recordCounts) {
      for (const sc of transportScenarios) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `${n}-vinyl-records-${sc.id}-guide`,
          `${n} vinyl records ${sc.label.toLowerCase()}`,
          `Packing & Carrying ${n} Vinyl Records: ${sc.label}`,
          `Exact case count, box dimensions, and weight math for ${n} sleeved LPs—${sc.note} for single and double gatefold albums.`,
          [`${n} lp moving boxes`, sc.label.toLowerCase(), "vinyl crate weight", "sleeved lp transport"],
          `vinyl record carrying case crate ${n} lp`
        );
        if (ok) count++;
      }
    }
  }

  // ---- CLUSTER 4: vinyl-record-dividers-organization (190) ----
  {
    const cluster = "vinyl-record-dividers-organization";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const colSizes = [100, 150, 200, 250, 300, 400, 500, 650, 800, 1000, 1500, 2000, 3000];
    const orgMethods = [
      { id: "single-and-double-lp-mixed-az", label: "Mixing Single & Double LPs A–Z", note: "keeps every artist together while accounting for uneven spine thickness" },
      { id: "separating-gatefolds-from-singles", label: "Separating Gatefolds From Singles", note: "isolates heavy 180g double albums into reinforced lower bays" },
      { id: "alphabetical-last-name-vs-first-name", label: "Last Name vs First Name A–Z Rules", note: "resolves band prefixes, solo artists, and 'The' articles cleanly" },
      { id: "genre-then-alphabetical-dividers", label: "Genre + Alphabetical Hybrid Sorting", note: "cuts browsing time on 500+ LP shelves using primary genre zones" },
      { id: "chronological-release-year-sorting", label: "Chronological Artist Discography", note: "orders studio albums, live double LPs, and reissues by release year" },
      { id: "record-label-jazz-classical-indexing", label: "Label-First Indexing (Jazz & Classical)", note: "groups Blue Note, Prestige, or Deutsche Grammophon catalog numbers" },
      { id: "divider-thickness-cumulative-space", label: "26-Divider Cumulative Shelf Space", note: "calculates how 26 wood vs polypropylene dividers affect cube fit" },
      { id: "vertical-vs-horizontal-divider-tabs", label: "Vertical vs Horizontal Tab Visibility", note: "avoids top tabs hitting the underside of 13.25-inch cube shelves" },
      { id: "new-arrivals-buffer-zone", label: "New Arrivals & Unfiled Buffer Bay", note: "stops weekly record purchases from triggering full-shelf shifts" },
      { id: "box-sets-and-oversize-editions", label: "Shelving Box Sets & Multi-LP Editions", note: "prevents thick 1.25-inch box sets from skewing alphabetical bay balance" },
      { id: "soundtracks-and-compilations-section", label: "Soundtracks & Various Artists Zone", note: "prevents compilation LPs from cluttering core artist A–Z rows" },
      { id: "discogs-inventory-shelf-mapping", label: "Mapping Discogs Folders to Shelf Cubes", note: "tags every cube bay A1–B4 so any LP is located in 5 seconds" },
      { id: "re-spacing-bays-after-growth", label: "Re-Balancing Cubes After 50 New LPs", note: "uses 15% empty right-hand slack per bay to absorb letter clusters like B, M, and S" },
      { id: "7-inch-and-10-inch-integration", label: "Organizing 7-Inch & 10-Inch Formats", note: "explains why smaller formats should never sit loosely between 12-inch LPs" },
      { id: "autobiographical-and-mood-sorting", label: "Mood & Listening-Session Grouping", note: "structures morning, studio, and late-night listening cubes without losing track" },
    ];

    for (const sz of colSizes) {
      for (const m of orgMethods) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `organizing-${sz}-vinyl-records-${m.id}`,
          `organizing ${sz} vinyl records ${m.label.toLowerCase()}`,
          `Organizing ${sz} Records: ${m.label}`,
          `Practical shelf organization blueprint for ${sz} albums—${m.note} with exact divider counts and cube expansion buffers.`,
          [`organize ${sz} vinyl records`, m.label.toLowerCase(), "vinyl record dividers", "single vs double lp sorting"],
          `vinyl record dividers A to Z for ${sz} lps`
        );
        if (ok) count++;
      }
    }
  }

  // ---- CLUSTER 5: outer-record-sleeves-gatefold (190) ----
  {
    const cluster = "outer-record-sleeves-gatefold";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const sleeveSizes = [50, 100, 150, 200, 250, 300, 400, 500, 750, 1000, 1200, 1500, 2000];
    const outerTopics = [
      { id: "3-mil-vs-4-mil-shelf-space-gain", label: "3 Mil vs 4 Mil Shelf Inches Added", note: "measures exact linear inches added when sleeving your collection" },
      { id: "5-mil-heavy-poly-thickness-impact", label: "5 Mil Outer Sleeve Bulk Math", note: "quantifies cube capacity loss when upgrading to 5 mil protective covers" },
      { id: "double-gatefold-13-inch-clearance", label: "13-Inch Oversize Gatefold Fit", note: "prevents split seams on thick Stoughton tip-on double jackets" },
      { id: "disc-behind-jacket-storage-method", label: "Storing Discs Behind the Jacket", note: "eliminates ring wear and spine splits while adding ~1.1 mm per LP" },
      { id: "open-side-vs-top-opening-orientation", label: "Top-Opening vs Side-Opening Sleeves", note: "stops dust intrusion while keeping spines readable on cube shelves" },
      { id: "resealable-flap-adhesive-safety", label: "Body-Adhesive vs Flap-Adhesive Risk", note: "prevents sticky flaps from catching expensive vintage cardboard covers" },
      { id: "bopp-clarity-vs-ldpe-slip", label: "BOPP High-Clarity vs LDPE Friction", note: "compares shelf sliding resistance when pulling tight single LPs" },
      { id: "pvc-outer-sleeve-offgassing-danger", label: "PVC Sleeve Off-Gassing & Vinyl Fog", note: "explains why heavy PVC sleeves permanently haze records and must be replaced" },
      { id: "shrink-wrap-vs-archival-outer-sleeve", label: "Leaving Shrink Wrap On vs Resleeving", note: "prevents progressive shrink-wrap tightening from warping corner tips" },
      { id: "hype-sticker-preservation-technique", label: "Transferring Hype Stickers Safely", note: "keeps original factory stickers intact on archival outer sleeves" },
      { id: "triple-gatefold-sleeve-sizing", label: "Triple Gatefold & 3LP Sleeve Sizing", note: "identifies exact 13.25-inch widths needed for 3LP sets" },
      { id: "japanese-obi-strip-outer-protection", label: "Protecting Japanese OBI Strips", note: "prevents tearing delicate paper OBI bands during shelf re-filing" },
      { id: "static-buildup-on-outer-poly-sleeves", label: "Reducing Outer Sleeve Static Cling", note: "prevents neighboring sleeves from dragging out adjacent LPs" },
      { id: "ring-wear-prevention-shelf-pressure", label: "Stopping Jacket Ring Wear on Shelves", note: "combines 3–4 mil outers with 12% slack to eliminate circular rub marks" },
      { id: "resleeving-budget-and-batch-plan", label: "Re-Sleeving Cost & Time Planning", note: "calculates exact pack counts and shelf expansion before buying sleeves" },
    ];

    for (const n of sleeveSizes) {
      for (const top of outerTopics) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `${n}-lps-${top.id}`,
          `${n} lps ${top.label.toLowerCase()}`,
          `${n} LPs Outer Sleeve Math: ${top.label}`,
          `Detailed outer sleeve planning for ${n} records—${top.note} across single LPs and thick double gatefold jackets.`,
          [`${n} outer record sleeves`, top.label.toLowerCase(), "gatefold outer sleeve size", "archival lp sleeves"],
          `archival outer vinyl record sleeves ${n} pack`
        );
        if (ok) count++;
      }
    }
  }

  // ---- CLUSTER 6: anti-static-inner-sleeves (185) ----
  {
    const cluster = "anti-static-inner-sleeves";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const innerCounts = [50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 1000, 1250, 1500];
    const innerTopics = [
      { id: "paper-vs-hdpe-rice-paper-thickness", label: "Paper vs HDPE Rice-Paper Thickness", note: "compares exact millimeter delta inside single and double LP jackets" },
      { id: "keeping-printed-lyric-inner-sleeves", label: "Keeping Original Printed Inners", note: "shows how storing both an archival inner and printed sleeve affects shelf width" },
      { id: "static-dust-reduction-after-wet-clean", label: "Post-Wet-Clean Inner Sleeve Swap", note: "stops paper dust from re-contaminating freshly ultrasonically cleaned grooves" },
      { id: "round-bottom-vs-square-rice-paper", label: "Round-Bottom vs Square Master Sleeves", note: "matches sleeve geometry to tight vintage 1960s jackets vs wide gatefolds" },
      { id: "poly-lined-paper-rigidity-tradeoff", label: "Poly-Lined Paper Sleeve Rigidity", note: "weighs easier vertical insertion against extra 0.35 mm thickness per disc" },
      { id: "double-lp-two-inner-sleeve-fit", label: "Fitting Two Archival Inners in Gatefolds", note: "prevents center spine bulging on narrow 2LP gatefold openings" },
      { id: "seam-split-prevention-inner-orientation", label: "Inner Sleeve Opening Orientation", note: "angles the inner opening 90 degrees upward to keep dust out and discs secure" },
      { id: "180g-thick-disc-inner-clearance", label: "180g & 200g Pressing Inner Clearance", note: "prevents bunching or wrinkling when sliding heavy audiophile discs inside" },
      { id: "die-cut-center-label-window-pros-cons", label: "Die-Cut Window vs Solid Archival Liners", note: "evaluates center-label visibility against dust exposure around the spindle hole" },
      { id: "acid-free-paper-yellowing-chemistry", label: "Acid-Free Archival Inner Chemistry", note: "prevents acidic pulp migration onto vintage record labels over decades" },
      { id: "plasticizer-leaching-vintage-poly-bags", label: "Spotting Degraded Vintage Poly Inners", note: "identifies hazy, brittle 1970s inner bags that bond to vinyl surfaces" },
      { id: "inner-sleeve-folding-fix-tight-jackets", label: "Fixing Bunched Corners in Tight Jackets", note: "uses round-bottom HDPE liners to eliminate snagged bottom corners" },
      { id: "black-vs-white-poly-lined-inners", label: "Black vs White Poly-Lined Inners", note: "compares dye-free archival safety and dust visibility on dark vs white sleeves" },
      { id: "bulk-inner-sleeve-replacement-schedule", label: "Phased Inner Sleeve Replacement Plan", note: "prioritizes high-value, newly cleaned, and paper-scuffed LPs first" },
      { id: "shelf-width-change-after-upgrading-inners", label: "Shelf Width Change After Inner Upgrade", note: "measures net linear inches gained or saved across your full library" },
    ];

    for (const n of innerCounts) {
      for (const top of innerTopics) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `${n}-records-${top.id}`,
          `${n} records ${top.label.toLowerCase()}`,
          `${n} Records Inner Sleeve Guide: ${top.label}`,
          `Archival inner sleeve analysis for ${n} LPs—${top.note} while protecting grooves from static and paper scuffs.`,
          [`${n} anti static inner sleeves`, top.label.toLowerCase(), "rice paper inner sleeves", "vinyl archival storage"],
          `anti static rice paper inner record sleeves ${n}`
        );
        if (ok) count++;
      }
    }
  }

  // ---- CLUSTER 7: sample-shelf-space-measurement (185) ----
  {
    const cluster = "sample-shelf-space-measurement";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const sampleCounts = [10, 15, 20, 25, 30];
    const collectionSizes = [100, 200, 300, 400, 500, 600, 750, 1000, 1250, 1500, 2000, 2500];
    const growthPaces = [
      { id: "2-per-month-2-years", label: "+2 LPs/Mo (2-Yr Growth)", added: 48 },
      { id: "4-per-month-2-years", label: "+4 LPs/Mo (2-Yr Growth)", added: 96 },
      { id: "6-per-month-3-years", label: "+6 LPs/Mo (3-Yr Growth)", added: 216 },
      { id: "10-per-month-3-years", label: "+10 LPs/Mo (3-Yr Growth)", added: 360 },
    ];

    for (const sc of sampleCounts) {
      for (const cs of collectionSizes) {
        for (const gp of growthPaces) {
          if (count >= cap) break;
          const ok = pushItem(
            cluster,
            `${sc}-lp-sample-shelf-math-for-${cs}-records-${gp.id}`,
            `${sc} lp sample shelf calculation for ${cs} records ${gp.label.toLowerCase()}`,
            `${sc}-LP Sample Math: ${cs} Records ${gp.label}`,
            `Turn a ${sc}-record ruler sample into exact shelf feet and cube counts for ${cs} current LPs plus ${gp.added} upcoming additions.`,
            [`${sc} record sample math`, `${cs} vinyl records shelf length`, "vinyl collection growth planner", "empirical lp thickness"],
            "digital caliper ruler vinyl shelf measurement"
          );
          if (ok) count++;
        }
      }
    }
  }

  // ---- CLUSTER 8: shelf-weight-load-archival-care (175) ----
  {
    const cluster = "shelf-weight-load-archival-care";
    let count = 0;
    const cap = INFO_TARGETS[cluster];

    const loadCollections = [150, 250, 350, 500, 750, 1000, 1250, 1500, 2000, 2500, 3000, 4000];
    const careTopics = [
      { id: "total-weight-pounds-and-kg", label: "Total Weight in Pounds & Kg", note: "models real mixed single and 180g double gatefold weight" },
      { id: "second-floor-apartment-joist-load", label: "Upper-Floor Joist Load Safety", note: "distributes heavy shelving perpendicular to residential floor joists" },
      { id: "kallax-orientation-horizontal-vs-vertical", label: "Cube Shelf Orientation Dowel Shear", note: "explains why load-bearing long shelves must sit horizontally across vertical dividers" },
      { id: "shelf-backstop-depth-alignment", label: "Rear Backstop Depth Alignment", note: "prevents jackets from sliding 3 inches deep into 15.3-inch cubes" },
      { id: "half-full-bay-lean-angle-warping", label: "Preventing Lean-Angle Vinyl Warping", note: "uses tall heavy bookends so partially filled bays stay within 5 degrees of vertical" },
      { id: "direct-sunlight-uv-jacket-fading", label: "UV Sunlight & Heat Warping Zones", note: "keeps shelving clear of south-facing windows and floor heating vents" },
      { id: "ideal-humidity-40-50-rh-mold-control", label: "Humidity & Mold Prevention (40–50% RH)", note: "protects cardboard jackets from foxing and musty odor in humid climates" },
      { id: "wall-stud-anti-tip-anchoring", label: "Wall-Stud Anti-Tip Anchor Spec", note: "secures tall 4×4 and 5×5 vinyl shelves against forward tip forces" },
      { id: "carpet-vs-hardwood-leveling-shims", label: "Leveling Heavy Shelves on Carpet", note: "prevents forward cabinet tilt on plush carpet tack strips" },
      { id: "radiator-and-hvac-vent-clearance", label: "Radiator & HVAC Vent Distance", note: "maintains safe 36-inch thermal buffers around vinyl walls" },
      { id: "vertical-stacking-vs-horizontal-stacking", label: "Why Horizontal LP Stacking Warps Discs", note: "quantifies crushing pressure on bottom discs when records are laid flat" },
      { id: "earthquake-lip-and-retention-straps", label: "Seismic Retention Lips for Record Bays", note: "keeps 180g pressings inside upper bays during tremors" },
      { id: "shelf-sag-measurement-straightedge-test", label: "Measuring Shelf Sag With a Straightedge", note: "spots 1/8-inch early particleboard deflection before failure" },
      { id: "off-floor-bottom-bay-flood-buffer", label: "Bottom-Bay Water & Pet Clearance", note: "elevates lower vinyl rows 4+ inches off basement or living-room floors" },
      { id: "annual-collection-weight-audit", label: "Annual Shelf Load & Growth Audit", note: "re-checks bay weights and slack after adding 50+ new records" },
    ];

    for (const n of loadCollections) {
      for (const top of careTopics) {
        if (count >= cap) break;
        const ok = pushItem(
          cluster,
          `${n}-vinyl-records-${top.id}`,
          `${n} vinyl records ${top.label.toLowerCase()}`,
          `${n} Vinyl Records: ${top.label} & Safety Guide`,
          `Structural load and archival care guide for ${n} records—${top.note} across single LPs and heavy 180g double gatefolds.`,
          [`${n} vinyl records weight`, top.label.toLowerCase(), "vinyl shelf load limit", "prevent vinyl warping"],
          `heavy duty vinyl record bookends wall anchor hygrometer`
        );
        if (ok) count++;
      }
    }
  }

  return items;
}

// Assemble full plan
const infoRaw = generateInformationalItems();

const plan = [];
let idCounter = 1;

for (const tx of TRANSACTIONAL_SPECS) {
  plan.push({
    id: idCounter++,
    type: "transactional",
    cluster: tx.cluster,
    slug: tx.slug,
    primaryKeyword: tx.primaryKeyword,
    secondaryKeywords: [
      `${tx.primaryKeyword} capacity`,
      `${tx.cluster.replaceAll("-", " ")} buyer guide`,
      "single and double gatefold lp fit",
      "empirical vinyl shelf dimensions",
    ],
    searchIntentSummary: `Commercial buyer's guide & product comparison for "${tx.primaryKeyword}" with measured internal clearances and sleeved LP capacity.`,
    title: fitTitle(tx.title, "Review"),
    metaDescription: fitMeta(tx.metaDescription),
    relatedClusterSlugs: [],
    amazonProductFocus: tx.amazonProductFocus,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: tx.uniqueVisualBrief,
    status: "pending",
  });
}

for (const inf of infoRaw) {
  plan.push({
    id: idCounter++,
    type: "informational",
    cluster: inf.cluster,
    slug: inf.slug,
    primaryKeyword: inf.primaryKeyword,
    secondaryKeywords: inf.secondaryKeywords,
    searchIntentSummary: inf.searchIntentSummary,
    title: inf.title,
    metaDescription: inf.metaDescription,
    relatedClusterSlugs: [],
    amazonProductFocus: inf.amazonProductFocus,
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    status: "pending",
  });
}

// Build closed zero-orphan cluster interlinking graph
const byCluster = new Map();
for (const item of plan) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, []);
  byCluster.get(item.cluster).push(item);
}

for (const [, list] of byCluster) {
  const txList = list.filter((i) => i.type === "transactional");
  const infoList = list.filter((i) => i.type === "informational");

  // Link each transactional item to 2 sibling transactional (if available) + 2 informational
  for (let i = 0; i < txList.length; i++) {
    const item = txList[i];
    const rel = new Set();
    if (txList.length > 1) {
      rel.add(txList[(i + 1) % txList.length].slug);
      if (txList.length > 2) rel.add(txList[(i + 2) % txList.length].slug);
    }
    if (infoList.length > 0) {
      rel.add(infoList[i % infoList.length].slug);
      rel.add(infoList[(i + 7) % infoList.length].slug);
    }
    rel.delete(item.slug);
    item.relatedClusterSlugs = Array.from(rel).slice(0, 4);
  }

  // Link each informational item to 1-2 transactional in same cluster + 3 ring-linked informational (guarantees in-degree >= 3 for every single page!)
  for (let i = 0; i < infoList.length; i++) {
    const item = infoList[i];
    const rel = new Set();
    if (txList.length > 0) {
      rel.add(txList[i % txList.length].slug);
      if (txList.length > 1) rel.add(txList[(i + 1) % txList.length].slug);
    }
    rel.add(infoList[(i + 1) % infoList.length].slug);
    rel.add(infoList[(i + 2) % infoList.length].slug);
    rel.add(infoList[(i + 11) % infoList.length].slug);
    rel.delete(item.slug);
    item.relatedClusterSlugs = Array.from(rel).slice(0, 5);
  }
}

// Write valid compact JSON (1 object per line inside JSON array)
const jsonLines = "[\n" + plan.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n";
fs.writeFileSync(OUT_PATH, jsonLines, "utf8");

const txCount = plan.filter((i) => i.type === "transactional").length;
const infoCount = plan.filter((i) => i.type === "informational").length;
console.log(`Built ${OUT_PATH}: total=${plan.length} (transactional=${txCount}, informational=${infoCount})`);
for (const [c, list] of byCluster) {
  const t = list.filter((x) => x.type === "transactional").length;
  const n = list.filter((x) => x.type === "informational").length;
  console.log(`  - ${c}: ${t} TX + ${n} INFO = ${list.length}`);
}
