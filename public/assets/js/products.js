/* ==========================================================================
   ATTAR NOOR · catalogue + editorial image URLs
   --------------------------------------------------------------------------
   Every photo is served from the Pexels CDN (free licence, no attribution
   required). See assets/CREDITS.md for the full source list.
   To add a perfume: copy one object, change the values, keep the id unique.
   Prices are in Bangladeshi Taka (৳) — the symbol comes from CONFIG.currency.
   ========================================================================== */

const px = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const SCENT_FAMILIES = [
  {
    name: "Woody",
    image: px(13165015, 700),
    alt: "Oud wood chips and brass shears on dark brown cloth",
    line: "Oud, sandalwood, cedar, vetiver",
    copy: "Smoke, resin and split wood. Our woody scents are built on aged agarwood and sandalwood — quiet at first, then impossible to forget.",
    mood: "Grounding"
  },
  {
    name: "Floral",
    image: px(18431315, 700),
    alt: "Pink flower glowing against deep emerald leaves",
    line: "Rose, jasmine, motia, tuberose",
    copy: "Rose from Taif, jasmine picked before sunrise, motia from the courtyards of Old Dhaka. Soft, but never plain.",
    mood: "Romantic"
  },
  {
    name: "Musky",
    image: px(21926652, 700),
    alt: "Black silk fabric folded into soft shadows",
    line: "White musk, amber, iris, sandal",
    copy: "The scent of warm skin and laundered silk. Musks sit close, soften every note around them, and stay for hours.",
    mood: "Intimate"
  },
  {
    name: "Fresh",
    image: px(16138683, 700),
    alt: "Lime half with leaves on a dark slate surface",
    line: "Bergamot, lime, green tea, neroli",
    copy: "Cold citrus and crushed leaves. Made for Dhaka mornings, white shirts and the first cup of cha.",
    mood: "Awake"
  },
  {
    name: "Oriental",
    image: px(13933906, 700),
    alt: "Cinnamon sticks and a spice jar on black stone",
    line: "Amber, saffron, cardamom, incense",
    copy: "Spice-market warmth: saffron, cardamom and amber melted into resin. Rich, golden, a little dangerous.",
    mood: "Sensual"
  },
  {
    name: "Citrus",
    image: px(16138682, 700),
    alt: "Citrus fruit and leaves arranged on a dark background",
    line: "Lemon, bergamot, neroli, mandarin",
    copy: "Bright rind oils pressed into attar. Sharp at the opening, warm and clean once they settle on the skin.",
    mood: "Bright"
  }
];

const PRODUCTS = [
  {
    id: "royal-oud-attar",
    name: "Royal Oud Attar",
    category: "Attar",
    family: "Woody",
    sizes: [
      { label: "3ml", price: 650 },
      { label: "6ml", price: 1100 },
      { label: "12ml", price: 1850 }
    ],
    oldPrice: 2200,
    images: [px(10629797), px(13165015), px(15580420)],
    notes: {
      top: ["Saffron", "Bergamot", "Pink Pepper"],
      heart: ["Cambodi Oud", "Damask Rose", "Cedar"],
      base: ["Amber", "White Musk", "Sandalwood"]
    },
    longevity: "10–12 hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["bold", "mysterious", "warm"],
    occasion: ["evening", "wedding", "winter"],
    description:
      "Aged Cambodi oud, softened with rose and a thread of saffron. This is the attar we blend in small copper pots each winter — dark honey in the bottle, smoke and velvet on the skin. One dab behind the ear lasts through a wedding and the drive home.",
    rating: 4.9,
    reviews: 128,
    badge: "Bestseller",
    featured: true
  },
  {
    id: "layla-rose-attar",
    name: "Layla Rose Attar",
    category: "Attar",
    family: "Floral",
    sizes: [
      { label: "3ml", price: 520 },
      { label: "6ml", price: 890 },
      { label: "12ml", price: 1450 }
    ],
    oldPrice: 1700,
    images: [px(12402359), px(18431315), px(14490634)],
    notes: {
      top: ["Taif Rose", "Lychee", "Green Stem"],
      heart: ["Rose Absolute", "Geranium", "Peony"],
      base: ["White Musk", "Vanilla", "Cashmere Wood"]
    },
    longevity: "8–10 hours",
    projection: "Moderate",
    gender: "Women",
    alcoholFree: true,
    mood: ["romantic", "warm", "elegant"],
    occasion: ["evening", "wedding", "eid"],
    description:
      "Rose the way it smells at 5am in a Rajshahi garden — wet, green and a little sharp, before the sun takes the dew. We round it with vanilla and musk so it dries down close to the skin rather than shouting across a room.",
    rating: 4.8,
    reviews: 96,
    badge: "Signature",
    featured: true
  },
  {
    id: "shamama-attar",
    name: "Shamama Attar",
    category: "Attar",
    family: "Oriental",
    sizes: [
      { label: "3ml", price: 480 },
      { label: "6ml", price: 820 },
      { label: "12ml", price: 1350 }
    ],
    oldPrice: null,
    images: [px(14490634), px(14490629), px(12402368)],
    notes: {
      top: ["Saffron", "Cardamom", "Clove"],
      heart: ["Henna", "Rose", "Sandalwood"],
      base: ["Amber", "Musk", "Tonka Bean"]
    },
    longevity: "8–10 hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["warm", "mysterious", "bold"],
    occasion: ["winter", "evening", "eid"],
    description:
      "The old shamama recipe: forty herbs, roots and spices cooked slowly until only the oil remains. Henna and saffron lead, amber holds it down. A winter attar, and a stubborn favourite of our regulars in Puran Dhaka.",
    rating: 4.7,
    reviews: 74,
    badge: "House Blend",
    featured: false
  },
  {
    id: "musk-al-haram",
    name: "Musk Al Haram",
    category: "Attar",
    family: "Musky",
    sizes: [
      { label: "3ml", price: 420 },
      { label: "6ml", price: 720 },
      { label: "12ml", price: 1200 }
    ],
    oldPrice: null,
    images: [px(14490688), px(12402368), px(14490629)],
    notes: {
      top: ["White Musk", "Aldehydes"],
      heart: ["Iris", "Violet", "Rose Water"],
      base: ["Sandalwood", "Amber", "Cotton Musk"]
    },
    longevity: "8 hours",
    projection: "Soft",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["calm", "elegant", "fresh"],
    occasion: ["everyday", "office", "gift"],
    description:
      "Clean, powdery, almost laundry-fresh. The scent people lean in to ask about rather than notice from across the room. Alcohol-free, so it stays gentle enough for Jummah, office days and sleeping children.",
    rating: 4.8,
    reviews: 112,
    badge: "Alcohol-free",
    featured: true
  },
  {
    id: "motia-attar",
    name: "Motia Attar",
    category: "Attar",
    family: "Floral",
    sizes: [
      { label: "3ml", price: 390 },
      { label: "6ml", price: 680 },
      { label: "12ml", price: 1100 }
    ],
    oldPrice: 1300,
    images: [px(16266295), px(18431315), px(14490634)],
    notes: {
      top: ["Jasmine Sambac", "Neroli"],
      heart: ["Tuberose", "Motia", "Ylang Ylang"],
      base: ["Sandalwood", "White Musk"]
    },
    longevity: "6–8 hours",
    projection: "Moderate",
    gender: "Women",
    alcoholFree: true,
    mood: ["romantic", "fresh", "elegant"],
    occasion: ["everyday", "wedding", "summer"],
    description:
      "Motia flowers are picked at dawn, before the heat opens them fully. That is the smell this attar keeps — white petals, cold water and a little green stem. Our most-requested bottle for summer weddings.",
    rating: 4.6,
    reviews: 68,
    badge: null,
    featured: false
  },
  {
    id: "nimbu-attar",
    name: "Nimbu Attar",
    category: "Attar",
    family: "Citrus",
    sizes: [
      { label: "3ml", price: 360 },
      { label: "6ml", price: 620 },
      { label: "12ml", price: 990 }
    ],
    oldPrice: null,
    images: [px(16138682), px(12402366), px(16138683)],
    notes: {
      top: ["Sicilian Lemon", "Bergamot", "Lime Leaf"],
      heart: ["Neroli", "Green Tea", "Mint"],
      base: ["White Musk", "Vetiver"]
    },
    longevity: "4–6 hours",
    projection: "Soft",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["fresh", "playful", "calm"],
    occasion: ["everyday", "office", "summer"],
    description:
      "A cold-pressed lemon rind, nothing more complicated than that. Wear it after a shower, before a meeting, or on the days when Dhaka feels too heavy. It fades in a few hours, which is exactly the point.",
    rating: 4.5,
    reviews: 54,
    badge: "Summer",
    featured: false
  },
  {
    id: "zafran-mukhallat",
    name: "Zafran Mukhallat",
    category: "Attar",
    family: "Oriental",
    sizes: [
      { label: "3ml", price: 550 },
      { label: "6ml", price: 950 },
      { label: "12ml", price: 1550 }
    ],
    oldPrice: 1800,
    images: [px(14490629), px(10629797), px(14490634)],
    notes: {
      top: ["Kashmiri Saffron", "Cinnamon"],
      heart: ["Rose", "Honey", "Immortelle"],
      base: ["Amber", "Musk", "Oud"]
    },
    longevity: "10 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["warm", "elegant", "bold"],
    occasion: ["wedding", "evening", "winter"],
    description:
      "Saffron threads steeped for weeks, then married to rose and honey. Golden, a little medicinal in the opening — as real saffron should be — then soft and skin-like. A wedding-season classic.",
    rating: 4.8,
    reviews: 81,
    badge: null,
    featured: false
  },
  {
    id: "white-oud-attar",
    name: "White Oud Attar",
    category: "Attar",
    family: "Woody",
    sizes: [
      { label: "3ml", price: 620 },
      { label: "6ml", price: 1050 },
      { label: "12ml", price: 1750 }
    ],
    oldPrice: null,
    images: [px(12402368), px(10629797), px(12402366)],
    notes: {
      top: ["Bergamot", "Juniper"],
      heart: ["White Oud", "Jasmine", "Cedar"],
      base: ["White Musk", "Sandalwood", "Ambrette"]
    },
    longevity: "9–10 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["elegant", "calm", "fresh"],
    occasion: ["office", "everyday", "wedding"],
    description:
      "Oud with the lights on: clean cedar, jasmine and a soft mineral woodiness instead of smoke. Built for people who like oud but cannot wear a full Hindi dehn to the office.",
    rating: 4.7,
    reviews: 59,
    badge: null,
    featured: false
  },
  {
    id: "emerald-hour-edp",
    name: "Emerald Hour EDP",
    category: "Perfume",
    family: "Oriental",
    sizes: [
      { label: "30ml", price: 2650 },
      { label: "50ml", price: 3850 },
      { label: "100ml", price: 6250 }
    ],
    oldPrice: 7200,
    images: [px(19855360), px(16239693), px(1475034)],
    notes: {
      top: ["Bergamot", "Pink Pepper", "Violet Leaf"],
      heart: ["Oud", "Frankincense", "Rose"],
      base: ["Amber", "Vetiver", "Cashmere Musk"]
    },
    longevity: "10–12 hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: false,
    mood: ["mysterious", "elegant", "bold"],
    occasion: ["evening", "office", "wedding"],
    description:
      "The bottle that started the house. Green bergamot over smoked oud and incense, drying into amber and vetiver. Wears like a dark green shawl — formal enough for a reception, warm enough for dinner afterwards.",
    rating: 4.9,
    reviews: 143,
    badge: "Bestseller",
    featured: true
  },
  {
    id: "amber-nuit-edp",
    name: "Amber Nuit EDP",
    category: "Perfume",
    family: "Oriental",
    sizes: [
      { label: "30ml", price: 2450 },
      { label: "50ml", price: 3650 },
      { label: "100ml", price: 5950 }
    ],
    oldPrice: null,
    images: [px(16239693), px(19855360), px(12402359)],
    notes: {
      top: ["Black Pepper", "Bergamot"],
      heart: ["Amber", "Labdanum", "Cinnamon"],
      base: ["Vanilla", "Tonka", "Oud"]
    },
    longevity: "10–12 hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: false,
    mood: ["warm", "bold", "mysterious"],
    occasion: ["evening", "wedding", "winter"],
    description:
      "Amber resin melted with pepper and a spoon of vanilla. Thick, golden and unapologetic — two sprays are enough for a winter evening. The eau de parfum version of our most requested mukhallat.",
    rating: 4.9,
    reviews: 87,
    badge: "New",
    featured: true
  },
  {
    id: "noir-oud-edp",
    name: "Noir Oud EDP",
    category: "Perfume",
    family: "Woody",
    sizes: [
      { label: "30ml", price: 2250 },
      { label: "50ml", price: 3400 },
      { label: "100ml", price: 5500 }
    ],
    oldPrice: null,
    images: [px(15580420), px(12336393), px(16239693)],
    notes: {
      top: ["Saffron", "Nutmeg"],
      heart: ["Hindi Oud", "Leather", "Rose"],
      base: ["Vetiver", "Amber", "Musk"]
    },
    longevity: "12 hours",
    projection: "Strong",
    gender: "Men",
    alcoholFree: false,
    mood: ["bold", "mysterious", "warm"],
    occasion: ["evening", "winter", "office"],
    description:
      "Leather, saffron and a serious Hindi oud. Sharp for the first twenty minutes, then settles into something like a library full of old books. If you want a perfume that enters the room before you do, this is it.",
    rating: 4.7,
    reviews: 64,
    badge: null,
    featured: false
  },
  {
    id: "beli-blanc-edp",
    name: "Beli Blanc EDP",
    category: "Perfume",
    family: "Floral",
    sizes: [
      { label: "30ml", price: 2150 },
      { label: "50ml", price: 3250 },
      { label: "100ml", price: 5100 }
    ],
    oldPrice: 5600,
    images: [px(19086285), px(18431315), px(16266295)],
    notes: {
      top: ["White Flowers", "Pear", "Aldehydes"],
      heart: ["Tuberose", "Jasmine", "Orange Blossom"],
      base: ["Musk", "Cedar", "Ambrette"]
    },
    longevity: "8 hours",
    projection: "Moderate",
    gender: "Women",
    alcoholFree: false,
    mood: ["elegant", "romantic", "calm"],
    occasion: ["wedding", "everyday", "gift"],
    description:
      "A white shirt of a perfume. Beli blossoms, orange flower and clean musk, softened with pear so it never turns soapy. Quiet enough for daytime, polished enough for a nikah.",
    rating: 4.6,
    reviews: 72,
    badge: null,
    featured: false
  },
  {
    id: "mocha-musk-edp",
    name: "Mocha Musk EDP",
    category: "Perfume",
    family: "Musky",
    sizes: [
      { label: "30ml", price: 2350 },
      { label: "50ml", price: 3500 },
      { label: "100ml", price: 5650 }
    ],
    oldPrice: null,
    images: [px(10397859), px(14490629), px(16239693)],
    notes: {
      top: ["Coffee", "Cardamom", "Bergamot"],
      heart: ["Cocoa", "Rose", "Sandalwood"],
      base: ["Musk", "Tonka", "Amber"]
    },
    longevity: "9–10 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: false,
    mood: ["warm", "playful", "elegant"],
    occasion: ["evening", "office", "winter"],
    description:
      "Espresso, cardamom and cocoa over a soft musk base. Comforting rather than sweet — like a cabin with the windows closed on a rainy February afternoon. Unisex in the truest sense.",
    rating: 4.7,
    reviews: 48,
    badge: "Cult",
    featured: false
  },
  {
    id: "oud-cambodi-chips",
    name: "Oud Cambodi Chips",
    category: "Oud",
    family: "Woody",
    sizes: [
      { label: "3g", price: 1200 },
      { label: "6g", price: 2200 },
      { label: "12g", price: 3900 }
    ],
    oldPrice: 4500,
    images: [px(13165015), px(12336393), px(15580420)],
    notes: {
      top: ["Resinous Smoke", "Bitter Orange"],
      heart: ["Agarwood", "Leather", "Honey"],
      base: ["Amber", "Earth", "Sandal"]
    },
    longevity: "Burns 45–60 minutes",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["warm", "mysterious", "bold"],
    occasion: ["evening", "winter", "gift"],
    description:
      "Aged Cambodi agarwood chips, graded by hand and packed in a brass-lidded jar. Three small pieces on a mabkhara will scent a whole flat. The grade we sell to Bhattiali families for winter gatherings.",
    rating: 4.8,
    reviews: 39,
    badge: "Aged 12 yrs",
    featured: true
  },
  {
    id: "dehn-al-oud-hindi",
    name: "Dehn Al Oud Hindi",
    category: "Oud",
    family: "Oriental",
    sizes: [
      { label: "3ml", price: 2850 },
      { label: "6ml", price: 4900 },
      { label: "12ml", price: 8500 }
    ],
    oldPrice: null,
    images: [px(12336393), px(10629797), px(15580420)],
    notes: {
      top: ["Oud Smoke", "Saffron"],
      heart: ["Hindi Agarwood", "Rose", "Leather"],
      base: ["Amber", "Musk", "Resin"]
    },
    longevity: "12+ hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["bold", "warm", "mysterious"],
    occasion: ["evening", "wedding", "winter"],
    description:
      "Pure dehn al oud, distilled from Indian agarwood and rested for a year. Animalic and smoky at first — that is the point — then rose and amber come through. A single drop on the wrist is a full day's wear.",
    rating: 4.9,
    reviews: 31,
    badge: "Limited",
    featured: true
  },
  {
    id: "bakhoor-al-layl",
    name: "Bakhoor Al Layl",
    category: "Bakhoor",
    family: "Oriental",
    sizes: [
      { label: "25g", price: 420 },
      { label: "50g", price: 720 },
      { label: "100g", price: 1250 }
    ],
    oldPrice: 1400,
    images: [px(17860008), px(17860048), px(15580420)],
    notes: {
      top: ["Bakhoor Smoke", "Rose"],
      heart: ["Oud", "Amber", "Spice"],
      base: ["Sandalwood", "Musk", "Resin"]
    },
    longevity: "Smoke lingers 2–3 hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["warm", "mysterious", "romantic"],
    occasion: ["eid", "evening", "wedding"],
    description:
      "Our night bakhoor: agarwood chips soaked in rose oil and amber, then dried for a week. Two pieces on the burner and the whole house smells like a wedding in Chawkbazar.",
    rating: 4.8,
    reviews: 57,
    badge: "Bestseller",
    featured: true
  },
  {
    id: "bakhoor-sultan",
    name: "Bakhoor Sultan",
    category: "Bakhoor",
    family: "Oriental",
    sizes: [
      { label: "25g", price: 480 },
      { label: "50g", price: 850 },
      { label: "100g", price: 1450 }
    ],
    oldPrice: null,
    images: [px(17860048), px(17860008), px(10397859)],
    notes: {
      top: ["Frankincense", "Citrus Peel"],
      heart: ["Oud", "Clove", "Cardamom"],
      base: ["Amber", "Sandalwood", "Benzoin"]
    },
    longevity: "Smoke lingers 3 hours",
    projection: "Strong",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["warm", "bold", "mysterious"],
    occasion: ["eid", "winter", "gift"],
    description:
      "Frankincense, clove and oud, pressed into small bricks. Sharper and more resinous than our Al Layl — the one we burn in the shop when the evening crowd comes in.",
    rating: 4.7,
    reviews: 42,
    badge: null,
    featured: false
  },
  {
    id: "bakhoor-rose-mahal",
    name: "Bakhoor Rose Mahal",
    category: "Bakhoor",
    family: "Floral",
    sizes: [
      { label: "25g", price: 390 },
      { label: "50g", price: 690 },
      { label: "100g", price: 1180 }
    ],
    oldPrice: null,
    images: [px(15580420), px(17860008), px(12402359)],
    notes: {
      top: ["Rose Petals", "Sugar"],
      heart: ["Rose", "Oud", "Saffron"],
      base: ["Musk", "Sandal", "Amber"]
    },
    longevity: "Smoke lingers 2 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["romantic", "warm", "elegant"],
    occasion: ["wedding", "eid", "everyday"],
    description:
      "Rose petals ground with a little sugar and oud, then pressed into discs. Feminine but not sweet — the smoke keeps it grown-up. Our brides order this by the 100g box.",
    rating: 4.6,
    reviews: 35,
    badge: "Wedding",
    featured: false
  },
  {
    id: "gold-trio-gift-set",
    name: "The Gold Trio",
    category: "Gift Set",
    family: "Oriental",
    sizes: [
      { label: "3 × 6ml", price: 4200 },
      { label: "3 × 12ml", price: 6900 }
    ],
    oldPrice: 7800,
    images: [px(12402366), px(12402359), px(19855360)],
    notes: {
      top: ["Saffron", "Bergamot"],
      heart: ["Rose", "Oud", "Amber"],
      base: ["Musk", "Sandalwood", "Vanilla"]
    },
    longevity: "8–12 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["elegant", "romantic", "warm"],
    occasion: ["gift", "wedding", "eid"],
    description:
      "Three of our most-loved attars — Layla Rose, Royal Oud and Musk Al Haram — in a brass-framed presentation box lined with emerald velvet. Gift note and wrapping are included in the price of this set.",
    rating: 4.9,
    reviews: 44,
    badge: "Gift Ready",
    featured: true
  },
  {
    id: "travel-discovery-set",
    name: "Travel Discovery Set",
    category: "Gift Set",
    family: "Fresh",
    sizes: [
      { label: "5 × 3ml", price: 1950 },
      { label: "8 × 3ml", price: 2850 }
    ],
    oldPrice: 3200,
    images: [px(12402368), px(12402366), px(16138682)],
    notes: {
      top: ["Bergamot", "Lemon"],
      heart: ["Motia", "Neroli", "Rose"],
      base: ["Musk", "Cedar", "Amber"]
    },
    longevity: "4–10 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["fresh", "calm", "playful"],
    occasion: ["gift", "everyday", "summer"],
    description:
      "Five (or eight) 3ml roll-ons in a stitched travel pouch: Nimbu, Motia, White Oud, Musk Al Haram and Layla Rose. The easiest way to find out which attar is yours — and the easiest gift to carry abroad.",
    rating: 4.7,
    reviews: 63,
    badge: "Try 5 scents",
    featured: true
  },
  {
    id: "rose-oud-gift-box",
    name: "Rose & Oud Gift Box",
    category: "Gift Set",
    family: "Floral",
    sizes: [
      { label: "6ml + 25g", price: 2450 },
      { label: "12ml + 50g", price: 3600 }
    ],
    oldPrice: null,
    images: [px(18431315), px(12402359), px(12402366)],
    notes: {
      top: ["Rose", "Saffron"],
      heart: ["Oud", "Rose Absolute"],
      base: ["Amber", "Musk", "Sandal"]
    },
    longevity: "8–12 hours",
    projection: "Moderate",
    gender: "Unisex",
    alcoholFree: true,
    mood: ["romantic", "warm", "elegant"],
    occasion: ["gift", "wedding", "eid"],
    description:
      "A bottle of Layla Rose attar and a box of Rose Mahal bakhoor, wrapped in wine-red paper with a brass seal. Our most-gifted set for weddings and Eid — add a gift note and we write it by hand.",
    rating: 4.9,
    reviews: 38,
    badge: "Most gifted",
    featured: false
  }
];
