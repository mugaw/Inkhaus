export interface Product {
  id: string;
  name: string;
  year: string;
  description: string;
  image: string;
  category: string;
  iconic?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  founded: string;
  country: string;
  description: string;
  longDescription: string;
  heroImage: string;
  logoColor: string;
  accentColor: string;
  category: string;
  milestones: { year: string; event: string }[];
  products: Product[];
  galleryImages: string[];
}

export const brands: Brand[] = [
  {
    id: "pelikan",
    name: "Pelikan",
    tagline: "German Precision Since 1838",
    founded: "1838",
    country: "Germany",
    category: "Fountain Pens",
    description: "The pinnacle of German engineering in fine writing instruments.",
    longDescription:
      "Founded in Hanover in 1838 by Carl Hornemann, Pelikan began as a paint and ink manufacturer before evolving into one of the world's most prestigious pen makers. Their piston-fill fountain pens set the standard for German craftsmanship. The iconic green-striped barrel and beak nib remain symbols of writing excellence across the globe.",
    heroImage:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1400&q=85&fit=crop",
    logoColor: "#1a4a2a",
    accentColor: "#2d7a44",
    milestones: [
      { year: "1838", event: "Founded by Carl Hornemann in Hanover, Germany" },
      { year: "1871", event: "Acquired by Günther Wagner; brand named after pelican bird" },
      { year: "1929", event: "Iconic piston-fill fountain pen mechanism patented" },
      { year: "1950", event: "M400 Souverän launched — the green stripe legend begins" },
      { year: "1982", event: "Modern Souverän collection reintroduced with premium finishes" },
      { year: "2006", event: "M1000 — flagship Pelikan, largest piston filler ever made" },
      { year: "2015", event: "Pelikan Hub global community events established worldwide" },
      { year: "2023", event: "Special Edition Toledo M900 in sterling silver filigree" },
    ],
    products: [
      {
        id: "pelikan-m400",
        name: "Souverän M400",
        year: "1950",
        description:
          "The green-striped classic that defined Pelikan. Piston filler with 14k gold nib.",
        image:
          "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "pelikan-m800",
        name: "Souverän M800",
        year: "1987",
        description:
          "The executive statement — larger body, 18k gold nib with outstanding line variation.",
        image:
          "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80&fit=crop",
        category: "Fountain Pen",
      },
      {
        id: "pelikan-m1000",
        name: "Souverän M1000",
        year: "2006",
        description:
          "Pelikan's magnum opus. Massive ink capacity, 18k broad nib, pure writing luxury.",
        image:
          "https://images.unsplash.com/photo-1518893494013-481c1d8ed3fd?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "pelikan-toledo",
        name: "Toledo M900",
        year: "1992",
        description:
          "Hand-engraved sterling silver overlay. A wearable work of art for collectors.",
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&fit=crop",
        category: "Limited Edition",
        iconic: true,
      },
      {
        id: "pelikan-4001",
        name: "4001 Ink",
        year: "1897",
        description:
          "The legendary Pelikan ink — acid-free, document-grade, in 30 vibrant colors.",
        image:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80&fit=crop",
        category: "Ink",
      },
      {
        id: "pelikan-k805",
        name: "Souverän K805",
        year: "2000",
        description:
          "The ballpoint counterpart — same elegance as the M800 with smooth writing action.",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80&fit=crop",
        category: "Ballpoint",
      },
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1596645677928-5ce0e0cb7e95?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80&fit=crop",
    ],
  },
  {
    id: "montblanc",
    name: "Montblanc",
    tagline: "The Art of Writing Since 1906",
    founded: "1906",
    country: "Germany",
    category: "Luxury Pens",
    description: "Where craftsmanship meets legacy — the world's most iconic luxury pen brand.",
    longDescription:
      "Born in Hamburg in 1906, Montblanc was originally named Simplo Filler Pen Co. The iconic white star logo — representing the snow-capped Mont Blanc peak — was introduced in 1913. The Meisterstück, launched in 1924, became the definitive luxury fountain pen and has been carried by heads of state, Nobel laureates, and visionaries ever since.",
    heroImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1400&q=85&fit=crop",
    logoColor: "#1a1a1a",
    accentColor: "#c9a84c",
    milestones: [
      { year: "1906", event: "Founded as Simplo Filler Pen Co. in Hamburg, Germany" },
      { year: "1913", event: "White star logo adopted, inspired by Mont Blanc's snowcap" },
      { year: "1924", event: "Meisterstück (Masterpiece) launched — changes pen history" },
      { year: "1952", event: "149 — the iconic oversized flagship model introduced" },
      { year: "1992", event: "Writers Edition series begins — celebrating literary giants" },
      { year: "1997", event: "Acquisition by Richemont Group, expansion into luxury goods" },
      { year: "2010", event: "Montblanc Heritage Collection revives vintage designs" },
      { year: "2024", event: "Meisterstück Centenary Edition — 100 years of mastery celebrated" },
    ],
    products: [
      {
        id: "mb-meisterstuck-149",
        name: "Meisterstück 149",
        year: "1952",
        description:
          "The king of fountain pens. Oversized, piston-fill, platinum trim, 18k nib.",
        image:
          "https://images.unsplash.com/photo-1619898804203-c6b892aba3b7?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "mb-meisterstuck-146",
        name: "Meisterstück 146 LeGrand",
        year: "1924",
        description:
          "The original Meisterstück — perfectly balanced, eternally classic. The world's best-selling luxury pen.",
        image:
          "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "mb-writers-homer",
        name: "Writers Edition Homer",
        year: "2020",
        description:
          "Hand-engraved blind Cyclops eye motif honoring the ancient Greek poet.",
        image:
          "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80&fit=crop",
        category: "Limited Edition",
      },
      {
        id: "mb-heritage-rouge",
        name: "Heritage Rouge et Noir",
        year: "2019",
        description:
          "Revival of the 1900s snake clip design with modern luxury execution.",
        image:
          "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=600&q=80&fit=crop",
        category: "Limited Edition",
        iconic: true,
      },
      {
        id: "mb-ink-bottle",
        name: "Permanent Ink",
        year: "1924",
        description:
          "Montblanc's permanent black ink — trusted for centuries of important documents.",
        image:
          "https://images.unsplash.com/photo-1554188572-9d184257b0c8?w=600&q=80&fit=crop",
        category: "Ink",
      },
      {
        id: "mb-notebook",
        name: "Fine Stationery Notebook",
        year: "2008",
        description:
          "Ivory-tinted, fountain pen-friendly pages in a leather-bound slim notebook.",
        image:
          "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=600&q=80&fit=crop",
        category: "Stationery",
      },
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1519219788971-8d9797e0928e?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1465929006919-3b69f1aa1604?w=800&q=80&fit=crop",
    ],
  },
  {
    id: "leuchtturm",
    name: "Leuchtturm1917",
    tagline: "Think on Paper Since 1917",
    founded: "1917",
    country: "Germany",
    category: "Notebooks",
    description: "The notebook of choice for thinkers, planners, and dreamers worldwide.",
    longDescription:
      "Established in Hamburg in 1917, Leuchtturm (meaning 'lighthouse' in German) has guided writers through over a century of ideas. Their notebooks are celebrated for acid-free paper, numbered pages, a master index, archival-quality binding, and 8 ribbon markers. Trusted by bullet journal communities, architects, scientists, and authors across the world.",
    heroImage:
      "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=1400&q=85&fit=crop",
    logoColor: "#1a2a4a",
    accentColor: "#3a5a9a",
    milestones: [
      { year: "1917", event: "Founded in Hamburg as an office supplies company" },
      { year: "1950", event: "Expansion into premium paper goods and specialty notebooks" },
      { year: "2000", event: "A5 Hardcover Medium notebook — the format that defined the brand" },
      { year: "2010", event: "Numbered pages and master index introduced as standard" },
      { year: "2012", event: "Official supplier for bullet journal methodology by Ryder Carroll" },
      { year: "2018", event: "Bauhaus Edition — 100-year tribute to the design movement" },
      { year: "2020", event: "Some by Lamy collaboration — exclusive limited editions" },
      { year: "2024", event: "Drehgriffel Nr. 2 — premium writing instrument with refillable cartridge" },
    ],
    products: [
      {
        id: "lt-a5-hardcover",
        name: "A5 Hardcover Medium",
        year: "2000",
        description:
          "249 acid-free pages, numbered, 8 colors of ink ribbon, master index. The perfect notebook.",
        image:
          "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80&fit=crop",
        category: "Notebook",
        iconic: true,
      },
      {
        id: "lt-bullet-journal",
        name: "Bullet Journal Edition 2",
        year: "2020",
        description:
          "Co-designed with Ryder Carroll — dotted grid, future log, weekly spread, key legend page.",
        image:
          "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80&fit=crop",
        category: "Notebook",
        iconic: true,
      },
      {
        id: "lt-bauhaus",
        name: "Bauhaus 100 Edition",
        year: "2018",
        description:
          "Geometric patterns inspired by the Dessau masters. Art-meets-function.",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80&fit=crop",
        category: "Special Edition",
      },
      {
        id: "lt-drehgriffel",
        name: "Drehgriffel Nr. 2",
        year: "2021",
        description:
          "A twist pen refined to perfection — matte finish, premium refill, architect-approved.",
        image:
          "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80&fit=crop",
        category: "Pen",
      },
      {
        id: "lt-pocket",
        name: "Pocket A6 Notebook",
        year: "2005",
        description:
          "Carry your thoughts everywhere. Same quality, half the size, double the portability.",
        image:
          "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=600&q=80&fit=crop",
        category: "Notebook",
      },
      {
        id: "lt-some-lamy",
        name: "Some by Lamy Edition",
        year: "2020",
        description:
          "Collaboration between two Hamburg legends — limited-run paired notebook and pen set.",
        image:
          "https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=600&q=80&fit=crop",
        category: "Collaboration",
        iconic: true,
      },
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80&fit=crop",
    ],
  },
  {
    id: "lamy",
    name: "Lamy",
    tagline: "Bauhaus Writing Culture Since 1930",
    founded: "1930",
    country: "Germany",
    category: "Fountain Pens",
    description: "Design-forward German pens shaped by Bauhaus philosophy and function.",
    longDescription:
      "Founded in Heidelberg in 1930, Lamy has built a reputation for iconic industrial design married with superb writing performance. The Safari, introduced in 1980, became the gateway pen for millions of fountain pen enthusiasts. Designed in-house, manufactured in Germany, loved worldwide — Lamy represents accessible luxury with a design-conscious soul.",
    heroImage:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1400&q=85&fit=crop",
    logoColor: "#2a2a2a",
    accentColor: "#d44000",
    milestones: [
      { year: "1930", event: "C. Josef Lamy founded the Heidelberg pen company" },
      { year: "1966", event: "Lamy 2000 — the timeless Bauhaus masterpiece designed by Gerd A. Müller" },
      { year: "1980", event: "Safari launched — the accessible, colorful gateway pen" },
      { year: "1994", event: "Al-Star — aluminum body Safari variant for a premium feel" },
      { year: "2000", event: "Studio series — slim, elegant, for the design professional" },
      { year: "2015", event: "Lamy Dialog series — cap-free retractable fountain pen debut" },
      { year: "2020", event: "Aion — ultra-slim titanium body, one-of-a-kind balance" },
      { year: "2023", event: "Lamy Safari 2023 Special Edition in Violet Blackberry" },
    ],
    products: [
      {
        id: "lamy-2000",
        name: "Lamy 2000",
        year: "1966",
        description:
          "Makrolon fiberglass body, hooded nib, piston fill. Gerd Müller's Bauhaus masterpiece.",
        image:
          "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "lamy-safari",
        name: "Safari",
        year: "1980",
        description:
          "The world's most popular gateway pen. Robust ABS body, cartridge/converter, 30+ colors.",
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "lamy-alstar",
        name: "Al-Star",
        year: "1994",
        description:
          "Safari's premium sibling in anodized aluminum — lighter, cooler, more tactile.",
        image:
          "https://images.unsplash.com/photo-1518893494013-481c1d8ed3fd?w=600&q=80&fit=crop",
        category: "Fountain Pen",
      },
      {
        id: "lamy-studio",
        name: "Studio",
        year: "2000",
        description:
          "Slender, elegant, propeller clip — the pen for creative professionals.",
        image:
          "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80&fit=crop",
        category: "Fountain Pen",
      },
      {
        id: "lamy-dialog",
        name: "Dialog 3",
        year: "2015",
        description:
          "No cap needed — twist mechanism retracts the nib into the barrel. Futuristic elegance.",
        image:
          "https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=600&q=80&fit=crop",
        category: "Fountain Pen",
        iconic: true,
      },
      {
        id: "lamy-t10",
        name: "T10 Ink Cartridges",
        year: "1966",
        description:
          "Lamy's proprietary ink cartridges — available in 8 signature colors.",
        image:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80&fit=crop",
        category: "Ink",
      },
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1568644396922-5c3bfae12521?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1596645677928-5ce0e0cb7e95?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&fit=crop",
    ],
  },
  {
    id: "staedtler",
    name: "Staedtler",
    tagline: "Masters of Drawing Since 1835",
    founded: "1835",
    country: "Germany",
    category: "Drawing & Sketching",
    description: "The architect's, artist's, and engineer's most trusted companion.",
    longDescription:
      "Friedrich Staedtler registered his pencil-making craft in Nuremberg in 1835, in a city with pencil traditions dating back to 1662. Over 185 years, Staedtler became the definitive brand for technical drawing, fine art, and professional sketching. From the iconic Triplus Fineliner to the Mars drafting pencil, Staedtler tools are found in every design studio and classroom worldwide.",
    heroImage:
      "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?w=1400&q=85&fit=crop",
    logoColor: "#8b1a1a",
    accentColor: "#cc2222",
    milestones: [
      { year: "1835", event: "Friedrich Staedtler registers pencil-making craft in Nuremberg" },
      { year: "1900", event: "Mars brand established — synonymous with technical precision" },
      { year: "1938", event: "Mars Lumograph graphite pencil launched — artist standard set" },
      { year: "1965", event: "Triplus roller ball introduced, triangular ergonomic grip patented" },
      { year: "1994", event: "Triplus Fineliner in 338 launched — the colorful icon" },
      { year: "2003", event: "Karat aquarell watercolor pencils redefine wet media" },
      { year: "2015", event: "Pigment Liner series — archival quality for professional illustration" },
      { year: "2022", event: "Digital pen range launched for iPad Pro and stylus users" },
    ],
    products: [
      {
        id: "staedtler-lumograph",
        name: "Mars Lumograph",
        year: "1938",
        description:
          "Break-resistant graphite in 20 grades (10H to 12B). The gold standard for fine art drawing.",
        image:
          "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80&fit=crop",
        category: "Pencil",
        iconic: true,
      },
      {
        id: "staedtler-triplus",
        name: "Triplus Fineliner 338",
        year: "1994",
        description:
          "0.3mm tip, 60-hour cap-off, triangular grip. In 50+ brilliant colors.",
        image:
          "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80&fit=crop",
        category: "Fineliner",
        iconic: true,
      },
      {
        id: "staedtler-pigmentliner",
        name: "Pigment Liner",
        year: "2015",
        description:
          "Archival-quality, waterproof, alcohol-resistant. 0.05–2.0mm range for every technique.",
        image:
          "https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?w=600&q=80&fit=crop",
        category: "Technical Pen",
        iconic: true,
      },
      {
        id: "staedtler-karat",
        name: "Karat Aquarell",
        year: "2003",
        description:
          "Watercolor pencils that dissolve beautifully — bridging drawing and painting.",
        image:
          "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80&fit=crop",
        category: "Watercolor",
      },
      {
        id: "staedtler-mars-eraser",
        name: "Mars Plastic Eraser",
        year: "1960",
        description:
          "The legendary white block eraser — PVC-free, residue-free, perfect clean lift.",
        image:
          "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=600&q=80&fit=crop",
        category: "Eraser",
      },
      {
        id: "staedtler-compass",
        name: "Mars 552 Compass Set",
        year: "1900",
        description:
          "Precision engineering in a leather case. The architect's drafting compass since the Mars era.",
        image:
          "https://images.unsplash.com/photo-1568644396922-5c3bfae12521?w=600&q=80&fit=crop",
        category: "Drawing Tools",
        iconic: true,
      },
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80&fit=crop",
    ],
  },
  {
    id: "rhodia",
    name: "Rhodia",
    tagline: "French Paper Perfection Since 1934",
    founded: "1934",
    country: "France",
    category: "Notepads",
    description: "France's most beloved notepad — beloved by chefs, architects, and writers.",
    longDescription:
      "Henri and Robert Verilhac founded Rhodia in Lyon in 1934. The iconic orange cover and smooth, fountain-pen-friendly ivory paper became a staple of French café culture and design studios. Today, Rhodia pads are known for their 80g/m² paper — perfectly smooth yet grippy enough for even the finest nibs without bleed-through. The webnotebook (Rhodiarama) and Goalbook expanded the lineup for modern planners.",
    heroImage:
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=1400&q=85&fit=crop",
    logoColor: "#5a1a00",
    accentColor: "#e65a00",
    milestones: [
      { year: "1934", event: "Henri & Robert Verilhac founded Rhodia in Lyon, France" },
      { year: "1950", event: "Iconic orange cover established as brand signature" },
      { year: "1970", event: "5mm square grid paper becomes the definitive Rhodia format" },
      { year: "2001", event: "Clairefontaine acquires Rhodia brand; quality doubles" },
      { year: "2009", event: "Rhodiarama webnotebook — premium bound notebook launched" },
      { year: "2016", event: "Goalbook introduced for bullet journaling community" },
      { year: "2019", event: "Black cover pads introduced alongside classic orange" },
      { year: "2023", event: "Papier Rhodia 90g ultra-smooth sheets added for calligraphy" },
    ],
    products: [
      {
        id: "rhodia-no16",
        name: "No.16 Orange Pad",
        year: "1934",
        description:
          "The original orange pad. 80g/m², micro-perforated, staple-bound. A6 in a pocket.",
        image:
          "https://images.unsplash.com/photo-1599153066269-d2e4b9609b90?w=600&q=80&fit=crop",
        category: "Notepad",
        iconic: true,
      },
      {
        id: "rhodia-webnotebook",
        name: "Webnotebook A5",
        year: "2009",
        description:
          "Hardcover, cloth-bound, fountain pen dream paper. 96 ivory sheets, elastic closure.",
        image:
          "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=600&q=80&fit=crop",
        category: "Notebook",
        iconic: true,
      },
      {
        id: "rhodia-goalbook",
        name: "Goalbook",
        year: "2016",
        description:
          "Dot grid + templates for bullet journaling. Pre-printed month/week spreads in 90g paper.",
        image:
          "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80&fit=crop",
        category: "Planner",
        iconic: true,
      },
      {
        id: "rhodia-no11",
        name: "No.11 Pocket Pad",
        year: "1940",
        description:
          "Slip it in a shirt pocket — A7 size, staple-bound, 80g grid paper.",
        image:
          "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=600&q=80&fit=crop",
        category: "Notepad",
      },
      {
        id: "rhodia-black",
        name: "Black Cover Pad No.16",
        year: "2019",
        description:
          "Same legendary paper, dark sophisticated cover for the modern minimalist.",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80&fit=crop",
        category: "Notepad",
      },
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80&fit=crop",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80&fit=crop",
    ],
  },
];

export const categories = [
  { id: "all", name: "All Brands", icon: "✦" },
  { id: "Fountain Pens", name: "Fountain Pens", icon: "✒" },
  { id: "Luxury Pens", name: "Luxury Pens", icon: "♛" },
  { id: "Notebooks", name: "Notebooks", icon: "📓" },
  { id: "Drawing & Sketching", name: "Drawing & Sketching", icon: "✏" },
  { id: "Notepads", name: "Notepads", icon: "📋" },
];
