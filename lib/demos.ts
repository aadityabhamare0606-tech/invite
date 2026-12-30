/**
 * Every demo design on the storefront, in one place.
 *
 * This file is the single source of truth for card data, tags and prices.
 * Previously this was duplicated across WeddingCollection.tsx, the
 * save-the-date page, the proposals page and three memories pages â€” which is
 * why the "6 designs" badge and the "9 designs" copy disagreed.
 *
 * Tags double as the visitor-facing filter chips, so a tag that no card
 * carries will never appear in the filter bar.
 */

export type DemoBadgeStyle =
  | "bestseller"
  | "ookind"
  | "popular"
  | "premium"
  | "classic"
  | "new"
  | "latest";

export type DemoCategory = "Wedding" | "Proposal" | "Memories";

export type DemoCardData = {
  id: string;
  badge: string;
  badges?: string[];
  badgeStyle: DemoBadgeStyle;
  type: string;
  title: string;
  description: string;
  price: string;
  priceUnit?: string;
  demoSrc: string;
  previewImg?: string;
  previewObjectPosition?: string;
  previewBg?: string;
  previewAccent?: string;
  hidePrice?: boolean;
  /** Opens the full website in a new tab instead of the phone preview. */
  fullSite?: boolean;
  category: DemoCategory;
  tags: string[];
};

/* â”€â”€ Tag vocabulary â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   "Best for â€¦" tags describe the customer's situation and drive the filter
   bar. The rest describe the design itself. */
export const USE_CASE_TAGS = [
  "Best for Mobile",
  "Best for Sharing",
  "Corporate Gifting",
  "Multi-event",
] as const;

export const STYLE_TAGS = [
  "Illustrated",
  "Premium Design",
  "Scroll Experience",
  "Interactive",
  "Live Countdown",
  "Unique Experience",
  "Destination Wedding",
] as const;

export type FilterDef = { id: string; label: string };

export const FILTERS: FilterDef[] = [
  { id: "All", label: "All" },
  ...USE_CASE_TAGS.map((t) => ({ id: t as string, label: t as string })),
  ...STYLE_TAGS.map((t) => ({ id: t as string, label: t as string })),
];

/* â”€â”€ The designs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const WEDDING_DEMOS: DemoCardData[] = [
  {
    id: "demo-trial",
    badge: "Best Seller",
    badgeStyle: "bestseller",
    type: "Premium",
    title: "Sealed with Love",
    description: "A wax-seal envelope opener, scratch-to-reveal date, story timeline, illustrated route map and soft background music.",
    price: "₹1,299",
    demoSrc: "/demos/wedding-note/index.html",
    previewImg: "/assets/demos/trial-card.webp",
    previewBg: "linear-gradient(145deg, #7a2a35 0%, #d98a8f 48%, #f6dcc8 100%)",
    previewAccent: "#c9a24d",
    tags: [
      "Best for Mobile",
      "Best for Sharing",
      "Interactive",
      "Live Countdown",
      "Corporate Gifting",
      "Multi-event",
      "Premium Design",
    ],
    category: "Wedding",
  },
  {
    id: "shubh-aarambh",
    badge: "NEW",
    badgeStyle: "new",
    type: "Destination",
    title: "Sunset Mandap",
    description:
      "A palace-arch video opener, Ganesha blessing, pull-to-reveal date, photo gallery and flip-calendar celebrations.",
    price: "₹1,299",
    demoSrc: "/demos/shubh-aarambh/index.html",
    previewImg: "/assets/demos/shubh-aarambh-card.webp",
    previewBg: "linear-gradient(145deg, #5c1824 0%, #a34a3c 52%, #e8c99a 100%)",
    previewAccent: "#c89b5b",
    tags: [
      "Best for Sharing",
      "Multi-event",
      "Interactive",
      "Premium Design",
      "Destination Wedding",
    ],
    category: "Wedding",
  },
  {
    id: "shubh-patrika",
    badge: "NEW",
    badgeStyle: "new",
    type: "Premium",
    title: "The Golden Doors",
    description:
      "A floral temple-door reveal, scratch-to-reveal date, six couple photos, five Udaipur celebrations, and a location map.",
    price: "₹1,299",
    demoSrc: "/demos/shubh-patrika/index.html",
    previewImg: "/assets/demos/shubh-patrika-card.webp",
    previewObjectPosition: "center",
    previewBg: "linear-gradient(145deg, #0c091b 0%, #2b1b3a 52%, #355f58 100%)",
    previewAccent: "#e6c97c",
    tags: [
      "Best for Sharing",
      "Multi-event",
      "Interactive",
      "Premium Design",
      "Destination Wedding",
    ],
    category: "Wedding",
  },
  {
    id: "demo-3",
    badge: "Best for Corporate Weddings",
    badgeStyle: "premium",
    type: "Illustrated",
    title: "Gulabi Khat",
    description: "Royal purple and gold — Marathi heritage, 3D flip cards.",
    price: "₹1,199",
    demoSrc: "/demos/rajwada-royale/index.html",
    previewImg: "/assets/demos/demo-3.webp?v=opened-20261026",
    previewBg: "linear-gradient(145deg, #0F0720 0%, #1e0a4e 50%, #2D1B69 100%)",
    previewAccent: "#1e0a4e",
    tags: [
      "Corporate Gifting",
      "Best for Mobile",
      "Multi-event",
      "Illustrated",
      "Premium Design",
    ],
    category: "Wedding",
  },
  {
    id: "wedding-invite-7",
    badge: "Premium Design",
    badgeStyle: "premium",
    type: "Premium",
    title: "Chandni Mahal",
    description: "Ganesh-seal opening, a moonlit scroll journey, five celebrations.",
    price: "₹1,199",
    demoSrc: "/demos/moonlit-palace/index.html",
    previewImg: "/assets/demos/wedding-invite-7-card.webp",
    previewBg: "linear-gradient(145deg, #0c091b 0%, #2b1b3a 52%, #355f58 100%)",
    previewAccent: "#e6c97c",
    tags: [
      "Premium for Corporate Weddings",
      "Best for Mobile Sharing",
      "Multi-event",
      "Premium Design",
      "Live Countdown",
    ],
    category: "Wedding",
  },
  {
    id: "demo-1",
    badge: "Popular",
    badgeStyle: "popular",
    type: "Classic",
    title: "Roshni Nights",
    description: "Floating lanterns, animated name reveal, live countdown.",
    price: "₹1,199",
    demoSrc: "/demos/lantern-dreams/index.html",
    previewImg: "/assets/demos/demo-1-card.webp",
    previewBg: "linear-gradient(145deg, #072e32 0%, #0a4e52 50%, #0e6e72 100%)",
    previewAccent: "#0a4e52",
    tags: ["Corporate Gifting", "Best for Mobile Sharing", "Multi-event", "Live Countdown"],
    category: "Wedding",
  },
  {
    id: "demo-15-mountain",
    badge: "NEW",
    badgeStyle: "new",
    type: "Destination",
    title: "First Light",
    description: "Scroll midnight to sunrise. Three events, three skies.",
    price: "₹1,299",
    demoSrc: "/demos/demo-15-mountain/index.html",
    previewImg: "/assets/demos/demo-15-mountain-502.webp?v=opened-20261026",
    previewBg: "linear-gradient(145deg, #0a0f1e 0%, #4a2060 45%, #f07030 100%)",
    previewAccent: "#f5c060",
    tags: [
      "Best for Mobile",
      "Multi-event",
      "Premium Design",
      "Scroll Experience",
      "Live Countdown",
      "Destination Wedding",
    ],
    category: "Wedding",
  },
  {
    id: "divine-wedding",
    badge: "Best for Mobile Sharing",
    badges: ["Best for Mobile Sharing", "Best for Corporate Weddings"],
    badgeStyle: "premium",
    type: "Premium",
    title: "Forever in Bloom",
    description:
      "A Ganesha blessing, a cinematic invitation opening, a scratch-to-reveal date and six wedding celebrations.",
    price: "₹1,299",
    demoSrc: "/demos/divine-wedding/index.html",
    previewImg: "/assets/demos/divine-wedding-card.webp",
    previewBg: "linear-gradient(145deg, #7a2a35 0%, #c9a55d 52%, #fbe9e0 100%)",
    previewAccent: "#c9a55d",
    tags: [
      "Best for Mobile Sharing",
      "Multi-event",
      "Premium Design",
      "Live Countdown",
      "Interactive",
    ],
    category: "Wedding",
  },
];

export const PROPOSAL_DEMOS: DemoCardData[] = [
  {
    id: "proposal-1",
    badge: "Mischievous",
    badgeStyle: "latest",
    type: "Proposal Page",
    title: "Do You Love Me?",
    description: "The No button runs away. Only Yes stays.",
    price: "₹499",
    priceUnit: "/ page",
    demoSrc: "/demos/demo-10/index.html",
    previewImg: "/assets/demos/proposal-preview-1.webp",
    previewBg: "linear-gradient(145deg, #0a0010 0%, #3d0020 50%, #6b0035 100%)",
    previewAccent: "#6b0035",
    tags: ["Best for Mobile", "Interactive", "Unique Experience"],
    category: "Proposal",
  },
  {
    id: "proposal-3",
    badge: "Hacker",
    badgeStyle: "new",
    type: "Proposal Page",
    title: "LoveOS Terminal",
    description: "Boots like a terminal. Matrix rain, typewriter, stats.",
    price: "₹499",
    priceUnit: "/ page",
    demoSrc: "/demos/demo-12/index.html",
    previewImg: "/assets/demos/proposal-preview-3.webp",
    previewBg: "linear-gradient(145deg, #020c06 0%, #040f08 50%, #020c06 100%)",
    previewAccent: "#004422",
    tags: ["Best for Mobile", "Interactive", "Unique Experience"],
    category: "Proposal",
  },
  {
    id: "proposal-4",
    badge: "Memory Jar",
    badgeStyle: "premium",
    type: "Proposal Page",
    title: "A Jar of Memories",
    description: "Tap the jar. Five folded memories, one by one.",
    price: "₹499",
    priceUnit: "/ page",
    demoSrc: "/demos/demo-13/index.html",
    previewImg: "/assets/demos/proposal-preview-4.webp?v=opened-20261026",
    previewBg: "linear-gradient(145deg, #FFF8F0 0%, #FFF4E8 50%, #FFF0EC 100%)",
    previewAccent: "#f5e0c0",
    tags: ["Best for Mobile", "Interactive", "Unique Experience"],
    category: "Proposal",
  },
];

/* Shown on /proposals but not on the home page. */
export const PROPOSAL_EXTRA_DEMOS: DemoCardData[] = [
  {
    id: "proposal-6",
    badge: "5 Experiences",
    badgeStyle: "premium",
    type: "Proposal Page",
    title: "Our Journey Together",
    description: "Five concepts in one link â€” terminal to love letter.",
    price: "₹499",
    priceUnit: "/ page",
    demoSrc: "/demos/proposal-journey/index.html",
    previewImg: "/assets/demos/proposal-preview-6.webp",
    previewBg: "linear-gradient(145deg, #1a0a2e 0%, #4C1D95 50%, #6b0035 100%)",
    previewAccent: "#a855f7",
    tags: ["Best for Mobile", "Interactive", "Unique Experience"],
    category: "Proposal",
  },
  {
    id: "proposal-7",
    badge: "Heart Flow",
    badgeStyle: "new",
    type: "Proposal Page",
    title: "Floating Hearts Journey",
    description: "Heart-shaped particles, seven chapters, one big question.",
    price: "₹499",
    priceUnit: "/ page",
    demoSrc: "/demos/floating-hearts/index.html",
    previewImg: "/assets/demos/proposal-preview-7.webp?v=opened-20261026",
    previewBg: "linear-gradient(145deg, #fff8f9 0%, #fef2f7 50%, #fde8f3 100%)",
    previewAccent: "#ff4b6e",
    tags: [
      "Best for Mobile",
      "Best for Sharing",
      "Interactive",
      "Unique Experience",
    ],
    category: "Proposal",
  },
];

export const MEMORY_DEMOS: {
  familyStory: DemoCardData[];
  familyMoments: DemoCardData[];
  weddingMemories: DemoCardData[];
  timeCapsule: DemoCardData[];
} = {
  familyMoments: [
    {
      id: "memories-family-moments",
      badge: "Sample Story",
      badgeStyle: "new",
      type: "Family Moments",
      title: "Mira's Little World",
      description:
        "Pregnancy, newborn days, first words, birthdays and three years of family photo and video memories.",
      price: "",
      hidePrice: true,
      demoSrc: "/demos/family-moments/index.html",
      previewImg: "/demos/family-moments/images/family-outdoors.webp",
      previewBg: "linear-gradient(145deg, #fff8f9 0%, #f5dce5 55%, #b51f5b 100%)",
      tags: ["Photo Story", "Family Milestones"],
      category: "Memories",
    },
  ],
  familyStory: [
    {
      id: "memories-family-story",
      badge: "Heirloom",
      badgeStyle: "popular",
      type: "Family Story",
      title: "The Family Archive",
      description: "A living chronicle of the people, places and little rituals that make a family.",
      price: "₹1,299",
      priceUnit: "/ experience",
      demoSrc: "/demos/memories-family-story/index.html",
      previewImg: "/assets/demos/memories-family-story.webp?v=memories-six-20261026",
      tags: ["Stories & Voices", "Made for Family"],
      category: "Memories",
    },
    {
      id: "memories-family-story-3",
      badge: "Interactive",
      badgeStyle: "new",
      type: "Family Story",
      title: "The Family Tree",
      description: "Explore generations, discover each person and hear the stories behind their names.",
      price: "₹1,299",
      priceUnit: "/ experience",
      demoSrc: "/demos/memories-family-story-3/index.html",
      previewImg: "/assets/demos/memories-family-story-3.webp?v=memories-six-20261026",
      tags: ["Interactive", "Generations"],
      category: "Memories",
    },
  ],
  weddingMemories: [
    {
      id: "memories-wedding-memories",
      badge: "Guest Album",
      badgeStyle: "popular",
      type: "Wedding Memories",
      title: "The Wedding Guest Album",
      description: "A beautiful photo album every guest can add to — browse by celebration, upload from phone or laptop.",
      price: "₹1,299",
      priceUnit: "/ experience",
      demoSrc: "/demos/memories-wedding-memories/index.html",
      previewImg: "/assets/demos/memories-wedding-memories.webp?v=guest-album-20261212b",
      tags: ["Guest Uploads", "Admin Folders"],
      category: "Memories",
    },
    {
      id: "memories-wedding-memories-3",
      badge: "New",
      badgeStyle: "premium",
      type: "Wedding Memories",
      title: "Wedding Stories",
      description: "Relive the wedding as stories — tap a celebration, send a heart, add your own photos.",
      price: "₹1,299",
      priceUnit: "/ experience",
      demoSrc: "/demos/memories-wedding-memories-3/index.html",
      previewImg: "/assets/demos/memories-wedding-memories-3.webp?v=stories-20261212b",
      tags: ["Story Mode", "Guest Uploads"],
      category: "Memories",
    },
  ],
  timeCapsule: [
    {
      id: "memories-time-capsule",
      badge: "Future Letter",
      badgeStyle: "new",
      type: "Time Capsule",
      title: "Letters to Tomorrow",
      description: "Write a message for a milestone, seal it away and let the chosen day reveal it.",
      price: "₹0",
      priceUnit: "demo",
      demoSrc: "/demos/memories-time-capsule/index.html",
      previewImg: "/assets/demos/memories-time-capsule.webp?v=memories-six-20261026",
      tags: ["Choose the Open Date", "Personal"],
      category: "Memories",
    },
    {
      id: "memories-time-capsule-3",
      badge: "Wax-Sealed",
      badgeStyle: "premium",
      type: "Time Capsule",
      title: "The Heirloom Letter Box",
      description: "Open a keepsake box of handwritten letters, sealed for the people and days ahead.",
      price: "₹0",
      priceUnit: "demo",
      demoSrc: "/demos/memories-time-capsule-3/index.html",
      previewImg: "/assets/demos/memories-time-capsule-3.webp?v=memories-six-20261026",
      tags: ["Tactile Reveal", "Letters for Later"],
      category: "Memories",
    },
  ],
};

/* â”€â”€ Counts used across the site â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const ALL_FILTERABLE_DEMOS: DemoCardData[] = [
  ...WEDDING_DEMOS,
  ...PROPOSAL_DEMOS,
];

/** Designs that can be filtered (memories live on their own pages). */
export const FILTERABLE_COUNT = ALL_FILTERABLE_DEMOS.length;

/** How many designs carry a given tag. */
export function countByTag(tag: string): number {
  return ALL_FILTERABLE_DEMOS.filter((d) => d.tags.includes(tag)).length;
}

/** Filters that at least one card actually carries. */
export function activeFilters() {
  return FILTERS.filter((f) => f.id === "All" || countByTag(f.id) > 0);
}

/* â”€â”€ Which designs to show on an intent page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   The 21 keyword landing pages used to render a hand-drawn fake browser
   chrome that said "Your wedding website". They now show the real designs
   that match the visitor's intent, with the live preview available. */
const byId = new Map(
  ALL_FILTERABLE_DEMOS.map((d) => [d.id, d]),
);

const CITY_FEATURED_DEMO_IDS = ["demo-1", "wedding-invite-7"] as const;
const CITY_FEATURED_DEMO_ID_SET: ReadonlySet<string> = new Set(CITY_FEATURED_DEMO_IDS);

function pick(...ids: string[]): DemoCardData[] {
  return ids.map((id) => {
    const card = byId.get(id);
    /* A missing id used to be dropped silently, which is how the demo-16
       card disappeared from the intent pages without a single error. */
    if (!card && process.env.NODE_ENV !== "production") {
      console.warn(`[demos] no card with id "${id}" — check demosForSlug()`);
    }
    return card;
  }).filter((d): d is DemoCardData => Boolean(d));
}

export function demosForSlug(slug: string): DemoCardData[] {
  const s = slug.toLowerCase();

  if (s.includes("proposal") || s.includes("marry-me")) {
    return pick("proposal-1", "proposal-3", "proposal-4");
  }
  if (s.includes("destination")) {
    return pick("demo-15-mountain", "wedding-invite-7");
  }
  if (s.includes("marathi")) {
    return pick("demo-3", "demo-1");
  }
  if (s.includes("hindi")) {
    return pick("demo-1", "demo-3");
  }
  if (s.includes("whatsapp")) {
    return pick("demo-trial", "wedding-invite-7", "demo-15-mountain");
  }
  if (s.includes("rsvp")) {
    return pick("wedding-invite-7", "demo-1", "demo-trial");
  }
  if (s.includes("mehendi") || s.includes("engagement") || s.includes("reception")) {
    return pick("wedding-invite-7", "demo-3");
  }
  if (s.includes("cost")) {
    return pick("demo-1", "demo-trial", "wedding-invite-7");
  }
  if (s.includes("video")) {
    return pick("demo-15-mountain", "demo-trial");
  }
  if (s.includes("pune") || s.includes("mumbai") || s.includes("delhi") || s.includes("bangalore")) {
    return [
      ...pick(...CITY_FEATURED_DEMO_IDS),
      ...WEDDING_DEMOS.filter((demo) => !CITY_FEATURED_DEMO_ID_SET.has(demo.id)),
    ];
  }
  return pick("demo-1", "wedding-invite-7");
}

/** Ladkiwale vs Ladkewale challenge demos, shown on /photo-booth. */
export const PHOTO_BOOTH_DEMOS: DemoCardData[] = [
  {
    id: "shaadi-dangal",
    badge: "Guest photo game",
    badgeStyle: "bestseller",
    type: "Photo Booth",
    title: "Shaadi Dangal",
    description: "Ivory and gold. Bride’s side and groom’s side, photo against photo, with a live score.",
    price: "₹1,899",
    priceUnit: "/ wedding",
    demoSrc: "/demos/shaadi-dangal/index.html",
    fullSite: true,
    previewImg: "/assets/demos/shaadi-dangal.webp?v=3",
    previewBg: "#fbf6ee",
    category: "Wedding",
    tags: ["Interactive"],
  },
  {
    id: "rassi-khench",
    badge: "Guest photo game",
    badgeStyle: "bestseller",
    type: "Photo Booth",
    title: "Rassi Khench",
    description: "Soft rose. Every photo pulls the rope towards your side of the family.",
    price: "₹1,899",
    priceUnit: "/ wedding",
    demoSrc: "/demos/rassi-khench/index.html",
    fullSite: true,
    previewImg: "/assets/demos/rassi-khench.webp?v=3",
    previewBg: "#fff8f6",
    category: "Wedding",
    tags: ["Interactive"],
  },
];
