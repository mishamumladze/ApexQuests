// ─────────────────────────────────────────────────────────────────────────────
// ApexQuests — Tour Data
// All tour content lives here. TourPage.tsx reads from this file.
// To add a new tour: add a new entry to TOURS.
// ─────────────────────────────────────────────────────────────────────────────

export type TourVariant = "group" | "private";

export interface StopActivity {
  text: string;
}

export interface ItineraryStop {
  time: string;
  title: string;
  desc: string;
  activities?: string[];
  note?: string;
  image: string;
  icon: string;
  duration: string | null;
  isTransit?: boolean;
  isHighlight?: boolean;
  isFood?: boolean;
}

export interface TourReview {
  name: string;
  flag: string;
  stars: number;
  text: string;
  date: string;
}

export interface TourVariantData {
  // Labels & badges
  typeBadgeLabel: string;       // e.g. "Group Tour" / "Private Tour"
  typeBadgeColor: string;

  // Pricing
  price: number;
  priceUnit: string;            // "per person" / "per group"
  priceNote: string;            // e.g. "up to 6 people" / ""
  maxGuests: number;            // max selectable guests (group) or fixed group (private)

  // Copy that changes
  tagline: string;
  intro: string;                // 2–3 sentence intro paragraph
  groupSizeCopy: string;        // shown in hero stats

  // Available dates (group only; private shows calendar hint)
  nextDates: string[];

  // Private-only callout (null for group)
  privateCallout: string | null;
}

export interface TourData {
  slug: string;
  name: string;
  region: string;
  duration: string;
  theme: string;
  difficulty: string;
  difficultyColor: string;
  language: string;
  heroImage: string;
  gallery: string[];
  rating: number;
  reviewCount: number;

  // Shared itinerary
  itinerary: ItineraryStop[];

  // Shared info lists
  included: string[];
  notIncluded: string[];
  whatToBring: { icon: string; item: string }[];
  knowBefore: { icon: string; title: string; desc: string }[];

  // Reviews
  reviews: TourReview[];

  // Per-variant overrides
  variants: Record<TourVariant, TourVariantData>;
}

// ─────────────────────────────────────────────────────────────────────────────
// KAZBEGI
// ─────────────────────────────────────────────────────────────────────────────

const kazbegiBase: Omit<TourData, "variants"> = {
  slug: "kazbegi",
  name: "Kazbegi Tour",
  region: "Greater Caucasus, Georgia",
  duration: "~11 hours",
  theme: "Nature & Culture",
  difficulty: "Easy – Moderate",
  difficultyColor: "#FFD23F",
  language: "English & Georgian",
  heroImage:
    "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=1800&q=80",
  gallery: [
    "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
  ],
  rating: 4.9,
  reviewCount: 214,

  itinerary: [
    {
      time: "09:00 AM",
      title: "Pick-up & Departure",
      desc: "Please arrive a few minutes early. We allow a 10-minute waiting time before departure.",
      note: "Pick-up address confirmed at booking",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
      icon: "🚐",
      duration: null,
      isTransit: true,
    },
    {
      time: "~10:00 AM",
      title: "Stop 1 — Ananuri Fortress",
      desc: "Explore the dramatic 17th-century castle complex perched above the brilliant blue Zhinvali Reservoir. One of Georgia's most photogenic spots — and that's saying something.",
      activities: [
        "Explore the 17th-century castle complex",
        "Visit the Church of the Assumption inside the fortress",
        "Panoramic photo stop over Zhinvali Reservoir",
      ],
      note: "Ananuri, Mtskheta-Mtianeti, Georgia",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
      icon: "🏰",
      duration: "~45 min",
    },
    {
      time: "~11:30 AM",
      title: "Stop 2 — Gudauri & Friendship Monument",
      desc: "Visit the iconic Soviet-era mosaic monument celebrating Georgian-Russian friendship, with sweeping views of the entire Greater Caucasus range at 2,200m altitude.",
      activities: [
        "Visit the iconic Soviet-era mosaic monument",
        "Sweeping views of the Greater Caucasus range",
        "Photo opportunity at 2,200m altitude",
      ],
      note: "Gudauri, Georgia",
      image:
        "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
      icon: "🗿",
      duration: "~30 min",
    },
    {
      time: "~13:00 PM",
      title: "Stop 3 — Kazbegi Town & Mineral Springs",
      desc: "Wander through charming Stepantsminda and taste the famous Georgian mineral water straight from natural springs — locals swear it cures everything.",
      activities: [
        "Short walk through Stepantsminda (Kazbegi) town",
        "Taste Georgian mineral water from the source",
      ],
      note: "Stepantsminda, Georgia",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80",
      icon: "💧",
      duration: "~30 min",
    },
    {
      time: "~13:30 PM",
      title: "Lunch Break",
      desc: "Sit down at a local Kazbegi restaurant and dig into traditional Georgian mountain cuisine — khinkali dumplings, mtsvadi skewers, fresh bread from a clay oven.",
      activities: [
        "Local Kazbegi restaurant stop",
        "Try traditional Georgian mountain cuisine",
      ],
      note: "At your own expense (~20–40 GEL)",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
      icon: "🍽️",
      duration: "~1 hour",
      isFood: true,
    },
    {
      time: "~14:30 PM",
      title: "Stop 4 — Gergeti Trinity Church",
      desc: "The undisputed highlight of the day. The 14th-century church at 2,170m with the colossal Mt. Kazbek (5,047m) looming behind it is one of the most iconic images in all of Georgia. Your guide brings its full 700-year history to life.",
      activities: [
        "Drive or hike up to the 14th-century church at 2,170m",
        "Guided tour of the medieval Georgian Orthodox church",
        "Breathtaking views of Mt. Kazbek (5,047m)",
        "Photography of the stunning mountain landscape",
      ],
      note: "Gergeti, Kazbegi, Georgia",
      image:
        "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
      icon: "⛪",
      duration: "~2 hours",
      isHighlight: true,
    },
    {
      time: "~20:00",
      title: "Return to Tbilisi",
      desc: "Scenic return along the Georgian Military Highway with stops at lookout points as the sun sets over the mountains.",
      note: "Drop-off address confirmed at booking",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
      icon: "🌙",
      duration: null,
      isTransit: true,
    },
  ],

  included: [
    "Comfortable A/C minivan transport",
    "Professional English & Georgian-speaking guide",
    "All entrance fees (Ananuri, Gergeti)",
    "Bottled water throughout the day",
    "Hotel / central Tbilisi pick-up & drop-off",
  ],

  notIncluded: [
    "Lunch and drinks (est. 20–40 GEL at local restaurants)",
    "Personal travel insurance",
    "Gratuities for guide & driver (appreciated!)",
    "Optional 4x4 vehicle to Gergeti if road conditions require it",
  ],

  whatToBring: [
    { icon: "👟", item: "Comfortable walking shoes (hiking boots ideal for Gergeti)" },
    { icon: "🧥", item: "Warm layer — temperatures drop significantly at altitude" },
    { icon: "☀️", item: "Sunscreen & sunglasses (strong UV at 2,000m+)" },
    { icon: "📷", item: "Camera / fully charged phone — you will want it" },
    { icon: "💵", item: "Cash in GEL for lunch and any souvenirs" },
    { icon: "🎒", item: "Small daypack for essentials" },
  ],

  knowBefore: [
    {
      icon: "⏰",
      title: "Punctuality matters",
      desc: "We depart sharp at 09:00 AM. We allow 10 minutes grace — after that the tour departs without late arrivals.",
    },
    {
      icon: "🏔️",
      title: "Weather can change fast",
      desc: "Caucasus weather is unpredictable. If Gergeti Church is inaccessible due to extreme conditions we will always find a great alternative.",
    },
    {
      icon: "📵",
      title: "Limited mobile signal",
      desc: "Coverage in Kazbegi and Gergeti is very limited. Download offline maps (Maps.me or Google Maps offline) before you go.",
    },
    {
      icon: "🐕",
      title: "Friendly dogs at Gergeti",
      desc: "There are friendly stray dogs at Gergeti Trinity Church — they are completely harmless and very used to tourists.",
    },
    {
      icon: "👗",
      title: "Dress modestly for the church",
      desc: "As an active place of worship, women should cover heads and shoulders inside Gergeti. Scarves are provided by your guide.",
    },
    {
      icon: "🚗",
      title: "Road to Gergeti",
      desc: "The road up to the church is unpaved and steep. We use suitable 4x4 vehicles. If conditions are unsafe we arrange the cable car instead.",
    },
  ],

  reviews: [
    {
      name: "Mia R.",
      flag: "🇩🇪",
      stars: 5,
      text: "Honestly one of the best days of my life. Our guide was funny, knowledgeable, and incredibly patient. The views from Gergeti made me tear up a little. 10/10 would do this every week.",
      date: "Feb 2025",
    },
    {
      name: "James T.",
      flag: "🇬🇧",
      stars: 5,
      text: "Booked solo and ended up making friends with the whole group. The trip was so well-paced — never rushed. Ananuri was a surprise highlight I completely underestimated.",
      date: "Jan 2025",
    },
    {
      name: "Priya N.",
      flag: "🇮🇳",
      stars: 5,
      text: "Gergeti Trinity Church against the snow-capped Kazbek is just unreal. Our guide explained the full history and it made the whole experience so much richer. Absolutely unmissable.",
      date: "Jan 2025",
    },
  ],
};

const kazbegiVariants: Record<TourVariant, TourVariantData> = {
  group: {
    typeBadgeLabel: "Group Tour",
    typeBadgeColor: "#00C9A7",

    price: 89,
    priceUnit: "per person",
    priceNote: "",
    maxGuests: 12,

    tagline: "Conquer the Caucasus with a great group of people",
    intro:
      "Join a small group of fellow adventurers for a full-day journey through the most dramatic landscapes Georgia has to offer. " +
      "From the medieval towers of Ananuri to the cloud-piercing church at Gergeti, every stop is guided, every detail is handled — " +
      "all you need to do is show up and enjoy.",
    groupSizeCopy: "Up to 12 people",

    nextDates: ["Sat 1 Mar", "Sun 2 Mar", "Sat 8 Mar", "Sun 9 Mar", "Sat 15 Mar"],

    privateCallout: null,
  },

  private: {
    typeBadgeLabel: "Private Tour",
    typeBadgeColor: "#7C3AED",

    price: 299,
    priceUnit: "per group",
    priceNote: "up to 6 people",
    maxGuests: 6,

    tagline: "Your guide, your pace, your Kazbegi",
    intro:
      "Experience the full Kazbegi day with just your group and a dedicated private guide. " +
      "Pick your own departure time, linger longer at the spots you love, and get the undivided attention of a local expert who knows every stone of this route. " +
      "Perfect for families, couples, or anyone who just doesn't want to share.",
    groupSizeCopy: "Just your group (up to 6)",

    nextDates: [],   // private shows a contact/custom date flow instead

    privateCallout:
      "Your private guide is exclusively yours for the entire day — no other passengers, no fixed pace, no compromises.",
  },
};

export const KAZBEGI_TOUR: TourData = {
  ...kazbegiBase,
  variants: kazbegiVariants,
};

// ─────────────────────────────────────────────────────────────────────────────
// TOURS REGISTRY — add future tours here
// ─────────────────────────────────────────────────────────────────────────────

export const TOURS: Record<string, TourData> = {
  kazbegi: KAZBEGI_TOUR,
  // svaneti: SVANETI_TOUR,
  // tbilisi-night: TBILISI_NIGHT_TOUR,
};