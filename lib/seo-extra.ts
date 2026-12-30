/**
 * More landing pages + long-form copy for the existing ones.
 *
 * lib/seo.ts merges everything here into `intentPages`, so every entry becomes
 * a real page at `/<slug>`, is listed in the sitemap, and gets Service +
 * FAQPage + BreadcrumbList structured data from app/[slug]/page.tsx.
 *
 * Why these pages: Search Console shows ~98% of current clicks come from the
 * brand words ("our moments live" …) and almost none from wedding searches.
 * People look for a wedding invitation website by FORMAT (digital, online,
 * e-invite, WhatsApp), LANGUAGE / COMMUNITY (Gujarati, Punjabi, Tamil, nikah…)
 * and CITY. Each group below targets one of those, with its own copy.
 */
import type { IntentPage, IntentFaq } from "./seo";

const PRICE = "₹1,299";

/* ───────────────────────────── languages & communities ─────────────────────── */

type Community = {
  slug: string;
  name: string; // "Gujarati"
  title: string;
  eyebrow: string;
  desc: string;
  intro: string;
  script: string; // "Gujarati script"
  card: string; // local name for the invitation card
  events: string[]; // ceremonies, in order
  motifs: string;
  points: [string, string, string];
  faqs: [IntentFaq, IntentFaq];
  body: [string, string];
  related: [string, string, string];
  keywords: [string, string, string];
};

const communities: Community[] = [
  {
    slug: "gujarati-wedding-invitation-website",
    name: "Gujarati",
    title: "Gujarati Wedding Invitation Website",
    eyebrow: "Gujarati lagna patrika, digital",
    desc: "Gujarati wedding invitation website with Garba, Pithi and Mandap Muhurat cards, Gujarati text and one WhatsApp link. Free preview, ₹1,299.",
    intro:
      "A lagna patrika that opens on every phone — Gujarati text, Ganpati blessings and a card for each ceremony from Pithi to Vidaay.",
    script: "Gujarati script",
    card: "lagna patrika",
    events: ["Ganesh Sthapana & Mandap Muhurat", "Pithi", "Garba & Raas night", "Jaan Aagman", "Vivah", "Vidaay"],
    motifs: "Ganpati, kalash with coconut, bandhani and rangoli patterns",
    points: [
      "Gujarati and English text side by side so every elder and cousin can read it",
      "Separate cards for Mandap Muhurat, Pithi, Garba night, Jaan and Vivah",
      "Venue map for party plots and banquet halls, plus RSVP in the same link",
    ],
    faqs: [
      { q: "Can the invitation be written in Gujarati?", a: "Yes. Send your wording in Gujarati script and we place it on the invitation, in Gujarati, English or both." },
      { q: "Can I add a Garba or Raas night card?", a: "Yes. Garba, Pithi, Mandap Muhurat and Jaan can each have their own card with date, time, venue and dress-code note." },
    ],
    body: [
      "A Gujarati wedding is a run of celebrations — Mandap Muhurat, Pithi, an evening of Garba, the Jaan and the Vivah itself — and a single printed lagna patrika rarely has room for the details of each. A wedding invitation website gives every function its own card, so the family that is invited only to Garba is not confused by the Vivah timings.",
      "Because the invitation is a link, you can share it in the family WhatsApp group the day the muhurat is fixed and update a venue or time later without reprinting anything. Guests living in Ahmedabad, Surat, Mumbai or abroad all see the same latest details, with the map and RSVP one tap away.",
    ],
    related: ["ahmedabad-wedding-invitation-website", "wedding-invitation-website-india", "whatsapp-wedding-invitation"],
    keywords: ["Gujarati wedding invitation website", "Gujarati lagna patrika online", "Gujarati digital wedding card"],
  },
  {
    slug: "punjabi-wedding-invitation-website",
    name: "Punjabi",
    title: "Punjabi Wedding Invitation Website",
    eyebrow: "Punjabi shaadi, digital",
    desc: "Punjabi wedding invitation website with Roka, Mehndi, Jaggo, Sangeet and Baraat cards, Gurmukhi text and one WhatsApp link. ₹1,299.",
    intro:
      "A big-fat-Punjabi-wedding invitation that keeps up with the celebration — every function on its own card, Gurmukhi or English text, one easy link.",
    script: "Gurmukhi script",
    card: "shaadi card",
    events: ["Roka", "Mehndi", "Jaggo", "Sangeet", "Chooda", "Baraat", "Pheras / Anand Karaj", "Reception"],
    motifs: "phulkari-inspired borders, marigold and bright jewel colours",
    points: [
      "Cards for Roka, Mehndi, Jaggo, Sangeet and Baraat — each with its own time and venue",
      "Gurmukhi, Hindi or English wording, set the way your family writes it",
      "Farmhouse and banquet venue maps, plus RSVP so you know the headcount",
    ],
    faqs: [
      { q: "Can you make a Sikh Anand Karaj invitation?", a: "Yes. See our Sikh wedding invitation page — we keep the Ik Onkar and gurdwara details respectful and clear." },
      { q: "Will it work for a Jaggo or Sangeet night invite?", a: "Yes. Pre-wedding nights like Jaggo and Sangeet get their own card, so guests only see the events they are invited to." },
    ],
    body: [
      "Punjabi weddings come with many nights and many guest lists — the Mehndi crowd is not the Baraat crowd. A wedding invitation website lets you list every function in one place and make it obvious which one is which, with a clear time, venue and map for each.",
      "Share it on WhatsApp the way you would send a video, and relatives in Chandigarh, Ludhiana, Delhi, Canada or the UK open the same page. When the Sangeet shifts venues, you change one card — no need to chase everyone with a new image.",
    ],
    related: ["sikh-wedding-invitation-website", "chandigarh-wedding-invitation-website", "mehendi-haldi-sangeet-invitation"],
    keywords: ["Punjabi wedding invitation website", "Punjabi shaadi card online", "Punjabi digital wedding invite"],
  },
  {
    slug: "tamil-wedding-invitation-website",
    name: "Tamil",
    title: "Tamil Wedding Invitation Website",
    eyebrow: "Tamil kalyana pathirikai, digital",
    desc: "Tamil wedding invitation website with Nichayathartham, Muhurtham and Reception cards, Tamil text, kolam motifs and a WhatsApp link. ₹1,299.",
    intro:
      "A kalyana pathirikai for the phone — Tamil text, temple-and-kolam design and a clear card for the Muhurtham and every function around it.",
    script: "Tamil script",
    card: "kalyana pathirikai",
    events: ["Nichayathartham", "Mehendi", "Muhurtham", "Mangalyadharanam", "Reception"],
    motifs: "kolam patterns, banana leaves, jasmine and temple gopuram lines",
    points: [
      "Tamil and English wording so grandparents and cousins abroad can both read it",
      "Early-morning Muhurtham time shown clearly, with a map to the kalyana mandapam",
      "Cards for Nichayathartham, Muhurtham and Reception with RSVP in one link",
    ],
    faqs: [
      { q: "Can the invitation be in Tamil?", a: "Yes. Send your wording in Tamil and we set it on the invitation in Tamil, English or both." },
      { q: "Can the Muhurtham time be highlighted?", a: "Yes. The Muhurtham date and time sit prominently on the card, with the mandapam name and map link beneath." },
    ],
    body: [
      "For a Tamil wedding the Muhurtham time is everything, and it is often early in the morning — which is exactly the detail that gets lost in a long forwarded message. On a wedding invitation website the Muhurtham gets its own card with the time, the mandapam and a map button, so no guest has to scroll for it.",
      "The same link covers the Nichayathartham, the reception and any evening function, and it works for relatives in Chennai, Coimbatore, Madurai, Singapore or the US. Update a detail once and everyone who opens the link sees it.",
    ],
    related: ["chennai-wedding-invitation-website", "wedding-invitation-website-india", "whatsapp-wedding-invitation"],
    keywords: ["Tamil wedding invitation website", "Tamil kalyana pathirikai online", "Tamil digital wedding invitation"],
  },
  {
    slug: "telugu-wedding-invitation-website",
    name: "Telugu",
    title: "Telugu Wedding Invitation Website",
    eyebrow: "Telugu pelli patrika, digital",
    desc: "Telugu wedding invitation website with Pelli Kuthuru, Muhurtham and Reception cards, Telugu text and a WhatsApp-ready link. ₹1,299.",
    intro:
      "A pelli patrika that travels on WhatsApp — Telugu text, auspicious motifs and a card for every ceremony from the Pelli Kuthuru to the reception.",
    script: "Telugu script",
    card: "pelli patrika",
    events: ["Pelli Kuthuru", "Mehendi", "Sangeet", "Muhurtham", "Reception"],
    motifs: "mango leaves, kalash, turmeric and kumkum tones",
    points: [
      "Telugu and English wording side by side",
      "Pelli Kuthuru, Muhurtham and Reception as separate cards",
      "Map to the function hall, with RSVP and a live countdown to the Muhurtham",
    ],
    faqs: [
      { q: "Can you write the pelli patrika in Telugu?", a: "Yes. Share your wording in Telugu and we set it on the invitation, in Telugu, English or both." },
      { q: "Can overseas relatives RSVP?", a: "Yes. RSVP works from any phone, so relatives in the US, UK or Gulf can reply from the same link." },
    ],
    body: [
      "Telugu families often have relatives spread across Hyderabad, Vijayawada, Visakhapatnam and the US, and a printed card cannot reach all of them in time. A wedding invitation website gives everyone the same, current pelli patrika the moment you share the link.",
      "Put the Muhurtham on a clear card with time and venue, add the Pelli Kuthuru and reception beside it, and let guests RSVP in one tap. It is the whole card — and the map — in a form that fits a phone screen.",
    ],
    related: ["hyderabad-wedding-invitation-website", "wedding-invitation-website-india", "wedding-website-with-rsvp-india"],
    keywords: ["Telugu wedding invitation website", "Telugu pelli patrika online", "Telugu digital wedding card"],
  },
  {
    slug: "bengali-wedding-invitation-website",
    name: "Bengali",
    title: "Bengali Wedding Invitation Website",
    eyebrow: "Bengali biye, digital",
    desc: "Bengali wedding invitation website with Aiburobhat, Gaye Holud, Biye and Bou Bhaat cards, Bengali text and a WhatsApp link. ₹1,299.",
    intro:
      "A biyer nimantran with the warmth of a Bengali wedding — Bengali text, alpona-inspired design and a card for Gaye Holud, the Biye and Bou Bhaat.",
    script: "Bengali script",
    card: "biyer nimantran",
    events: ["Aiburobhat", "Gaye Holud", "Biye", "Bou Bhaat", "Reception"],
    motifs: "alpona patterns, shola-work borders, red and white tones",
    points: [
      "Bengali and English wording for every guest",
      "Aiburobhat, Gaye Holud, Biye and Bou Bhaat on their own cards",
      "Venue map for Kolkata clubs and banquet halls, with RSVP included",
    ],
    faqs: [
      { q: "Can the invitation be in Bengali?", a: "Yes. Send your wording in Bengali script and we place it on the invitation, in Bengali, English or both." },
      { q: "Can I include Bou Bhaat and the reception?", a: "Yes. Each function — Gaye Holud, Biye, Bou Bhaat, Reception — gets its own card with date, time and venue." },
    ],
    body: [
      "A Bengali wedding stretches across several days of rituals, and each has its own family and timing. Rather than cramming everything into one printed nimantran, a wedding invitation website lets every function sit on its own card — clear, easy to find and easy to update.",
      "The link works for relatives in Kolkata, Durgapur, Delhi or abroad, and you can keep the tone of the card traditional with alpona-style borders and a warm red-and-white palette. Guests can open the map and RSVP without installing anything.",
    ],
    related: ["kolkata-wedding-invitation-website", "wedding-invitation-website-india", "digital-wedding-invitation-india"],
    keywords: ["Bengali wedding invitation website", "Bengali biyer nimantran online", "Bengali digital wedding card"],
  },
  {
    slug: "malayalam-wedding-invitation-website",
    name: "Malayalam",
    title: "Malayalam Wedding Invitation Website",
    eyebrow: "Malayalam kalyana kuri, digital",
    desc: "Malayalam wedding invitation website with Engagement, Muhurtham, Sadya and Reception cards, Malayalam text and a WhatsApp-ready link. ₹1,299.",
    intro:
      "A kalyana kuri for the phone — Malayalam text, a card for the Muhurtham and the reception, and the venue map one tap away.",
    script: "Malayalam script",
    card: "kalyana kuri",
    events: ["Engagement", "Muhurtham", "Sadya", "Reception"],
    motifs: "nilavilakku lamps, gold-and-ivory tones and banana-leaf borders",
    points: [
      "Malayalam and English wording, written the way your family writes it",
      "Muhurtham, Sadya and Reception details on clear separate cards",
      "Map to the auditorium or temple, plus RSVP for the Gulf and overseas family",
    ],
    faqs: [
      { q: "Can the invitation be written in Malayalam?", a: "Yes. Send your wording in Malayalam and we set it on the invitation, in Malayalam, English or both." },
      { q: "Is it suitable for families abroad?", a: "Yes. It is one link that opens anywhere, so relatives in the Gulf, the UK or the US see the same details as family in Kerala." },
    ],
    body: [
      "Many Malayali families have relatives in the Gulf, the UK and North America, and a kalyana kuri on paper simply cannot reach them in time. A wedding invitation website can — one link, opened on any phone, with every detail in Malayalam, English or both.",
      "Give the Muhurtham its own card, list the Sadya and the reception beside it, and add a map to the auditorium or temple. If a time changes, you update the page, not a hundred forwarded images.",
    ],
    related: ["wedding-invitation-website-india", "whatsapp-wedding-invitation", "wedding-website-with-rsvp-india"],
    keywords: ["Malayalam wedding invitation website", "Malayalam kalyana kuri online", "Malayalam digital wedding card"],
  },
  {
    slug: "kannada-wedding-invitation-website",
    name: "Kannada",
    title: "Kannada Wedding Invitation Website",
    eyebrow: "Kannada maduve patrike, digital",
    desc: "Kannada wedding invitation website with Nischayatartha, Muhurtha and Reception cards, Kannada text and a WhatsApp-ready link. ₹1,299.",
    intro:
      "A maduve patrike that opens on every phone — Kannada text, a card for each ceremony and a map to the kalyana mantapa.",
    script: "Kannada script",
    card: "maduve patrike",
    events: ["Nischayatartha", "Arishina Shastra", "Muhurtha", "Reception"],
    motifs: "temple-tower lines, jasmine and kumkum tones",
    points: [
      "Kannada and English wording, together or separate",
      "Nischayatartha, Muhurtha and Reception as separate cards",
      "Map to the kalyana mantapa and RSVP in the same link",
    ],
    faqs: [
      { q: "Can the invitation be in Kannada?", a: "Yes. Send your wording in Kannada and we set it on the invitation, in Kannada, English or both." },
      { q: "Can I share it on WhatsApp?", a: "Yes. It is a single link, built to open quickly on a phone and to look good in a WhatsApp preview." },
    ],
    body: [
      "For a Kannada wedding, the details guests actually need are the Muhurtha time and the kalyana mantapa. A wedding invitation website puts both up front — the time on a card, the venue behind a map button — and keeps the rest of the ceremonies neatly beneath.",
      "Share it once in the family group and relatives in Bengaluru, Mysuru, Mangaluru or abroad all open the same current page. Add an RSVP so you know how many are coming before the caterer asks.",
    ],
    related: ["wedding-invitation-website-bangalore", "wedding-invitation-website-india", "whatsapp-wedding-invitation"],
    keywords: ["Kannada wedding invitation website", "Kannada maduve patrike online", "Kannada digital wedding card"],
  },
  {
    slug: "sikh-wedding-invitation-website",
    name: "Sikh",
    title: "Sikh Wedding Invitation Website (Anand Karaj)",
    eyebrow: "Anand Karaj, digital",
    desc: "Sikh wedding invitation website for the Anand Karaj, Milni and reception — Gurmukhi text, respectful design and one WhatsApp link. ₹1,299.",
    intro:
      "A respectful, beautiful Anand Karaj invitation — gurdwara details, Gurmukhi blessings and every function in one link.",
    script: "Gurmukhi script",
    card: "Anand Karaj invitation",
    events: ["Roka", "Mehndi", "Jaggo", "Anand Karaj", "Milni", "Reception"],
    motifs: "Ik Onkar, soft gold-and-saffron tones and phulkari-inspired borders",
    points: [
      "Gurmukhi blessing and English wording, set with care",
      "Anand Karaj at the gurdwara, Milni and reception on separate cards",
      "Gurdwara and banquet maps, with RSVP and a headcount",
    ],
    faqs: [
      { q: "Can you add Ik Onkar and a Gurmukhi blessing?", a: "Yes. Tell us the line you want and where it should sit, and we place it respectfully at the top of the invitation." },
      { q: "Can it include the Anand Karaj timing and gurdwara?", a: "Yes. The Anand Karaj gets its own card with date, time, gurdwara name and map, followed by Milni and the reception." },
    ],
    body: [
      "A Sikh wedding invitation carries a sacred line and a clear timetable — the Anand Karaj at the gurdwara, the Milni beforehand and the reception that follows. A wedding invitation website can present all of this with the care it deserves, and keep each guest oriented with a card per function.",
      "Share the link on WhatsApp and it opens the same for family in Punjab, Delhi, Canada or the UK. If the gurdwara or reception venue changes, one edit updates the page for everyone.",
    ],
    related: ["punjabi-wedding-invitation-website", "chandigarh-wedding-invitation-website", "wedding-invitation-website-india"],
    keywords: ["Sikh wedding invitation website", "Anand Karaj invitation online", "Sikh digital wedding card"],
  },
  {
    slug: "muslim-nikah-invitation-website",
    name: "Muslim",
    title: "Muslim Wedding (Nikah) Invitation Website",
    eyebrow: "Nikah & Walima, digital",
    desc: "Muslim wedding invitation website for the Nikah, Mehndi and Walima — Urdu or English text, tasteful design and one WhatsApp link. ₹1,299.",
    intro:
      "A graceful nikah invitation — geometric and arabesque design, Urdu or English wording, and a clear card for the Nikah and the Walima.",
    script: "Urdu script",
    card: "nikah invitation",
    events: ["Mangni", "Mehndi", "Dholki", "Nikah", "Walima"],
    motifs: "arabesque and geometric patterns, calligraphic lines and deep jewel tones",
    points: [
      "Urdu, Hindi or English wording — with an opening line of your choice",
      "Mehndi, Nikah and Walima on their own cards, each with time and venue",
      "Hall or banquet map plus RSVP so you know the headcount",
    ],
    faqs: [
      { q: "Can the invitation be written in Urdu?", a: "Yes. Share your wording in Urdu and we set it on the invitation, in Urdu, Hindi, English or a mix." },
      { q: "Can it include both Nikah and Walima?", a: "Yes. The Nikah and the Walima each get a card with their own date, time and venue, along with Mehndi and Dholki if you wish." },
    ],
    body: [
      "A Muslim wedding invitation website keeps the elegance of a printed nikah card and adds what paper cannot: a map to the hall, a clear timetable for the Mehndi, Nikah and Walima, and a way for guests to confirm they are coming.",
      "Design stays tasteful — arabesque and geometric patterns, calligraphic lines and a restrained palette — and the wording stays yours. One link in the family group reaches relatives in Hyderabad, Lucknow, Mumbai, the Gulf or anywhere else.",
    ],
    related: ["hyderabad-wedding-invitation-website", "lucknow-wedding-invitation-website", "wedding-invitation-website-india"],
    keywords: ["Muslim wedding invitation website", "nikah invitation online", "walima invitation digital"],
  },
  {
    slug: "christian-wedding-invitation-website-india",
    name: "Christian",
    title: "Christian Wedding Invitation Website India",
    eyebrow: "Church wedding & reception, digital",
    desc: "Christian wedding invitation website for the church ceremony and reception — scripture verse, venue maps, RSVP and one WhatsApp link. ₹1,299.",
    intro:
      "A graceful church-wedding invitation — your chosen verse, the ceremony and reception on separate cards, and an easy way to RSVP.",
    script: "English or your regional script",
    card: "wedding invitation",
    events: ["Engagement / Roce", "Church ceremony", "Reception"],
    motifs: "soft florals, a simple cross and warm ivory tones",
    points: [
      "A scripture verse or blessing of your choice at the top",
      "Church ceremony and reception on clear cards with maps to each venue",
      "RSVP and a countdown to the big day, in one link",
    ],
    faqs: [
      { q: "Can you add a Bible verse?", a: "Yes. Choose the verse or blessing you want and we set it beautifully near the top of the invitation." },
      { q: "Can it list the church and the reception hall separately?", a: "Yes. The church service and the reception each have their own card with time, venue and a map link." },
    ],
    body: [
      "A Christian wedding invitation website keeps things simple and warm: your verse, your names, the time of the service and the reception, and a map for each venue. The result reads like your printed card, but opens on every phone.",
      "Share it by WhatsApp or email and guests can find the church, check parking or travel notes and RSVP in a couple of taps. Relatives in Goa, Kerala, Mumbai, Mangaluru or abroad see exactly the same details.",
    ],
    related: ["wedding-invitation-website-india", "reception-invitation-website-india", "wedding-website-with-rsvp-india"],
    keywords: ["Christian wedding invitation website India", "church wedding invitation online", "Christian digital wedding card"],
  },
];

function communityPage(c: Community): IntentPage {
  return {
    slug: c.slug,
    title: c.title,
    description: c.desc,
    eyebrow: c.eyebrow,
    price: PRICE,
    intro: c.intro,
    points: [...c.points],
    faqs: [
      ...c.faqs,
      {
        q: `What functions can a ${c.name} wedding invitation website include?`,
        a: `${c.events.join(", ")} — each can have its own card with date, time, venue and map. Design motifs can echo ${c.motifs}, and wording can be set in ${c.script} and English.`,
      },
      {
        q: `How much does a ${c.name} wedding invitation website cost?`,
        a: `${PRICE}, including personalisation with your names, events, photos and ${c.script} wording. You see a free preview before you pay, and it is ready in 2–3 working days.`,
      },
    ],
    related: [...c.related],
    keywords: [...c.keywords, `${c.name} ${c.card} online`],
    body: [...c.body],
    group: "community",
  };
}

/* ───────────────────────────────── cities ─────────────────────────────────── */

type City = {
  slug: string;
  city: string;
  region: string;
  /** What is distinctive about weddings there (kept factual and general). */
  flavour: string;
  venues: string;
  langs: string;
  related: [string, string];
};

const CITY_SLUG = (c: string) => `${c.toLowerCase()}-wedding-invitation-website`;

const newCities: City[] = [
  { slug: CITY_SLUG("hyderabad"), city: "Hyderabad", region: "Telangana", flavour: "Telugu, Urdu and Hindi-speaking families, often with a Muhurtham or Nikah followed by a large reception", venues: "function halls, convention centres and farmhouses around Banjara Hills, Jubilee Hills, Gachibowli and Shamshabad", langs: "Telugu, Urdu, Hindi and English", related: ["telugu-wedding-invitation-website", "muslim-nikah-invitation-website"] },
  { slug: CITY_SLUG("chennai"), city: "Chennai", region: "Tamil Nadu", flavour: "early-morning Muhurtham ceremonies in kalyana mandapams, followed by a reception the same evening", venues: "kalyana mandapams, temple halls and East Coast Road resorts", langs: "Tamil and English", related: ["tamil-wedding-invitation-website", "wedding-invitation-website-india"] },
  { slug: CITY_SLUG("kolkata"), city: "Kolkata", region: "West Bengal", flavour: "several days of rituals — Aiburobhat, Gaye Holud, the Biye and Bou Bhaat — each with its own guests", venues: "clubs, banquet halls and heritage houses across Salt Lake, New Town, Alipore and Ballygunge", langs: "Bengali, Hindi and English", related: ["bengali-wedding-invitation-website", "wedding-invitation-website-india"] },
  { slug: CITY_SLUG("ahmedabad"), city: "Ahmedabad", region: "Gujarat", flavour: "festive Garba and Pithi nights ahead of a Vivah with large family guest lists", venues: "party plots and banquet halls along SG Highway, Bopal and Prahlad Nagar", langs: "Gujarati, Hindi and English", related: ["gujarati-wedding-invitation-website", "mehendi-haldi-sangeet-invitation"] },
  { slug: CITY_SLUG("jaipur"), city: "Jaipur", region: "Rajasthan", flavour: "palace and heritage-hotel weddings with guests travelling in from other cities", venues: "heritage hotels, havelis and resorts around Amer Road and the city outskirts", langs: "Hindi, Rajasthani and English", related: ["destination-wedding-invitation-website", "wedding-invitation-website-india"] },
  { slug: CITY_SLUG("udaipur"), city: "Udaipur", region: "Rajasthan", flavour: "lakeside palace weddings where almost every guest is travelling and needs clear schedule and arrival details", venues: "lake-view palaces and resorts around Lake Pichola and Fateh Sagar", langs: "Hindi and English", related: ["destination-wedding-invitation-website", "mehendi-haldi-sangeet-invitation"] },
  { slug: CITY_SLUG("lucknow"), city: "Lucknow", region: "Uttar Pradesh", flavour: "Awadhi hospitality, with Hindi and Urdu wording and large multi-function celebrations", venues: "marriage lawns and banquet halls around Gomti Nagar, Hazratganj and Sultanpur Road", langs: "Hindi, Urdu and English", related: ["hindi-wedding-invitation-website", "muslim-nikah-invitation-website"] },
  { slug: CITY_SLUG("chandigarh"), city: "Chandigarh", region: "Chandigarh tricity", flavour: "Punjabi celebrations spread across Chandigarh, Mohali, Panchkula and Zirakpur with a long list of pre-wedding nights", venues: "banquets and farmhouses in Chandigarh, Mohali, Panchkula and Zirakpur", langs: "Punjabi, Hindi and English", related: ["punjabi-wedding-invitation-website", "sikh-wedding-invitation-website"] },
  { slug: CITY_SLUG("indore"), city: "Indore", region: "Madhya Pradesh", flavour: "large family weddings with Hindi wording and multiple functions across a few days", venues: "banquet halls, lawns and resorts around Vijay Nagar and the Bypass road", langs: "Hindi and English", related: ["hindi-wedding-invitation-website", "wedding-invitation-website-india"] },
  { slug: CITY_SLUG("nagpur"), city: "Nagpur", region: "Maharashtra", flavour: "Marathi and Hindi-speaking families with a lagna ceremony, sangeet and reception", venues: "lawns and mangal karyalayas around Wardha Road and Dharampeth", langs: "Marathi, Hindi and English", related: ["marathi-wedding-invitation-website", "wedding-invitation-website-india"] },
];

function cityPage(c: City): IntentPage {
  return {
    slug: c.slug,
    title: `Wedding Invitation Website ${c.city}`,
    description: `Wedding invitation website for ${c.city} weddings — events, venue map, photos, RSVP and one WhatsApp link. Free preview, ₹1,299.`,
    eyebrow: `${c.city} wedding invitations`,
    price: PRICE,
    intro: `A personalised wedding invitation website for ${c.city} couples — every function, venue and RSVP in one link for family and friends.`,
    points: [
      `Every function in one link, with a map to each ${c.city} venue`,
      `Wording in ${c.langs}, set the way your family writes it`,
      "RSVP so you know the headcount before the caterer asks",
    ],
    faqs: [
      { q: `Can I order a wedding invitation website from ${c.city}?`, a: `Yes. Everything happens on WhatsApp and phone, so you can order from ${c.city} without visiting anyone — share your details, approve the free preview and get your link in 2–3 working days.` },
      { q: `Can it show venues in ${c.city}?`, a: `Yes. Each function gets its own card with date, time, venue name and a map link — whether it is ${c.venues}.` },
      { q: "How much does it cost?", a: `${PRICE} for any design, including personalisation with your names, events, photos and RSVP.` },
    ],
    related: [...c.related, "wedding-invitation-cost-india"],
    keywords: [`wedding invitation website ${c.city}`, `digital wedding invitation ${c.city}`, `online wedding card ${c.city}`, `wedding website ${c.city}`],
    body: cityBody(c.city, c.flavour, c.venues, c.langs),
    group: "city",
    /* These pages share about 70% of their wording, which Google treats as
       doorway pages. Remove this line for a city once it has real content:
       weddings done there, its own photos, local wording. */
    noindex: true,
  };
}

function cityBody(city: string, flavour: string, venues: string, langs: string): string[] {
  return [
    `Weddings in ${city} often mean ${flavour}. A printed card has room for only a fraction of that; a wedding invitation website gives each function its own card, so a guest invited to one event sees exactly what they need — date, time, venue and map.`,
    `Venues in ${city} range across ${venues}, which is why a map button on every card saves so many phone calls. Your wording can be set in ${langs}, and one link in the family WhatsApp group reaches relatives in ${city} and everywhere else.`,
  ];
}

/* ─────────────────────────────── generic format pages ───────────────────── */

const formatPages: IntentPage[] = [
  {
    slug: "wedding-card-online-india",
    title: "Wedding Card Online India",
    description: "A modern wedding card online for India — events, venue map, photos and RSVP in one WhatsApp link. See a free preview first. ₹1,299.",
    eyebrow: "Online wedding card",
    price: PRICE,
    intro: "Still searching for a wedding card online? Get one that opens on every phone, carries every function and can be updated after you send it.",
    points: [
      "Looks like a premium card, works like a website — no app, no download",
      "Every ceremony, venue and map in one link instead of a stack of images",
      "Keep a small printed card for elders and send the link to everyone else",
    ],
    faqs: [
      { q: "Is an online wedding card the same as a PDF?", a: "No. A PDF or image is fixed once sent. An online wedding card is a web page, so it opens fast on a phone, has maps and RSVP, and can be updated later." },
      { q: "Can I still print a card?", a: "Yes. Many families print a small card for elders and share the online wedding card with everyone else, so no one is left out." },
      { q: "How much does an online wedding card cost?", a: `${PRICE} for any design, with personalisation included and a free preview before you pay.` },
    ],
    related: ["digital-wedding-invitation-india", "whatsapp-wedding-invitation", "wedding-invitation-cost-india"],
    keywords: ["wedding card online India", "marriage card online", "online shaadi card", "e wedding card"],
    body: [
      "Searching for a wedding card online usually ends in a template you edit yourself, a PDF you forward, or a video that cannot be changed. An online wedding card from OurMoment is a little different: we build it for you as a mobile web page, so it looks designed, loads quickly and can be corrected after you share it.",
      "Because it is one link, it travels well — in the family WhatsApp group, on a status, by email or as a QR code on a printed card. Guests get the schedule, the maps and an RSVP, and you stop answering the same ‘what time and where?’ message fifty times.",
    ],
    group: "format",
  },
  {
    slug: "e-invite-wedding-india",
    title: "E-Invite for Wedding India",
    description: "A wedding e-invite for India that guests actually open — animated, mobile-first, with maps, RSVP and one WhatsApp link. ₹1,299.",
    eyebrow: "Wedding e-invite",
    price: PRICE,
    intro: "An e-invite that feels like a celebration — animated, personal and shared as one link on WhatsApp.",
    points: [
      "A beautiful animated opening, then every function in order",
      "Venue maps, calendar-friendly dates and RSVP built in",
      "Opens instantly on any phone — nothing to install",
    ],
    faqs: [
      { q: "What is a wedding e-invite?", a: "A digital invitation sent as a link or file instead of a printed card. Ours is a personalised web page with your events, venues, photos and RSVP." },
      { q: "Will guests need an app?", a: "No. The e-invite opens in the phone browser from a WhatsApp, SMS or email link." },
      { q: "Can I send different e-invites to different groups?", a: "Yes. Many couples share the full multi-function link with family and a shorter one with friends. Ask us about it when you order." },
    ],
    related: ["digital-wedding-invitation-india", "wedding-card-online-india", "whatsapp-wedding-invitation"],
    keywords: ["e invite wedding India", "wedding e invitation", "e invitation card for wedding", "wedding einvite"],
    body: [
      "An e-invite is only as good as the number of guests who open it and understand it. That is why ours is built as a page for the phone: large text, one function per card, a button for the map and a clear RSVP — and a short, tasteful animation to make the first moment feel like opening a card.",
      "Send it the way your guests already talk — WhatsApp — and the link preview shows your names and date before anyone even taps. If something changes, update the page once and every guest sees the latest version.",
    ],
    group: "format",
  },
  {
    slug: "nri-wedding-invitation-website",
    title: "Wedding Invitation Website for NRI Guests",
    description: "A wedding invitation website that works for family in India and abroad — clear times, travel details, RSVP and one link. ₹1,299.",
    eyebrow: "For family in India and overseas",
    price: PRICE,
    intro: "Family in the US, UK, Canada or the Gulf should feel as close to your wedding as the cousins down the road. One link, every detail, every time zone.",
    points: [
      "Dates and times clearly shown, with a short note for overseas guests",
      "Travel, stay and arrival details beside each function",
      "RSVP from any phone, so you know who is flying in",
    ],
    faqs: [
      { q: "Does it work for guests outside India?", a: "Yes. It is a normal web page, so it opens in any country on any phone or laptop." },
      { q: "Can I add travel and stay details?", a: "Yes. Add notes on airports, hotels, shuttles and dress code beside each function." },
      { q: "Can overseas guests RSVP?", a: "Yes. The RSVP works from anywhere and shows you who has replied." },
    ],
    related: ["destination-wedding-invitation-website", "wedding-website-with-rsvp-india", "wedding-invitation-website-india"],
    keywords: ["NRI wedding invitation website", "Indian wedding website for overseas guests", "destination wedding website India", "wedding website for guests abroad"],
    body: [
      "An Indian wedding with overseas guests has a different problem from a local one: people need to plan flights, leave and hotels weeks ahead, and they need the answers in one place. A wedding invitation website puts the schedule, the venues and the travel notes together so a cousin in New Jersey can plan as easily as one in Pune.",
      "Share a single link in the family group, add a line for guests travelling from abroad — arrival day, hotel block, what to wear for each function — and use RSVP to see who is coming. You can add new details as plans firm up, without resending anything.",
    ],
    group: "format",
  },
  {
    slug: "wedding-website-builder-india",
    title: "Wedding Website Maker India — We Build It For You",
    description: "Skip the DIY wedding website builder. We build your Indian wedding website for you: events, maps, photos, RSVP and one link. ₹1,299.",
    eyebrow: "Done-for-you wedding website",
    price: PRICE,
    intro: "No drag-and-drop, no templates to fight with. Send us your details on WhatsApp and get a finished, designer-quality wedding website.",
    points: [
      "We do the building — you just share names, dates, venues and photos",
      "Indian-wedding-ready: multiple functions, regional wording, family names",
      "Free preview first; pay only when you love it",
    ],
    faqs: [
      { q: "Do I have to design it myself?", a: "No. Pick a design you like, share your details and we personalise it for you." },
      { q: "How is this different from a DIY builder?", a: "Builders give you a blank template to fill. We deliver a finished design built for Indian multi-function weddings, ready to share." },
      { q: "How long does it take?", a: "Usually 2–3 working days, with a free preview before you pay. Rush delivery is possible on request." },
    ],
    related: ["wedding-invitation-website-india", "wedding-invitation-cost-india", "wedding-website-with-rsvp-india"],
    keywords: ["wedding website builder India", "wedding website maker India", "create wedding website India", "make a wedding website"],
    body: [
      "Many couples search for a wedding website builder and then spend evenings wrestling with a template that was never meant for a five-function Indian wedding. We take that off your plate: you choose a design you like from the collection and send the details; we build it, check it on real phones and send you a preview.",
      "You get the benefits of a custom wedding website — your names, events, story, gallery, map and RSVP — without learning a tool. And because it is a link, you can share it with everyone the same day.",
    ],
    group: "format",
  },
];

/* ───────────── long-form copy for pages that already exist in seo.ts ───────── */

export const bodyBySlug: Record<string, string[]> = {
  "wedding-invitation-website-india": [
    "A wedding invitation website is a small, personalised website for your wedding — your names, date, every function, venues with maps, photos, your story and an RSVP — shared as one link instead of a pile of images and PDFs. Because it is built for the phone, guests open it from WhatsApp in a second and find what they need without pinching or scrolling.",
    "Indian weddings have more moving parts than a single card can hold: Mehendi, Haldi, Sangeet, the wedding itself and the reception, often with different guest lists. A wedding invitation website lets each function have its own card and lets you correct a time or venue later without re-sending anything. Every design in the collection is ₹1,299 with personalisation included and a free preview first.",
  ],
  "digital-wedding-invitation-india": [
    "A digital wedding invitation is an invitation delivered on a screen rather than on paper. The simplest kind is an image or PDF; the more useful kind is a web page, because a page can hold maps, a schedule, photos and RSVP, and can be updated after you send it.",
    "That is the kind we make. It keeps the beauty of a designed card, adds the practical things guests ask for, and arrives as one link on WhatsApp. For families who still want paper, a small printed card with a QR code to the digital version is a popular middle path.",
  ],
  "online-wedding-invitation-india": [
    "An online wedding invitation lives at a link rather than inside a file, which changes what it can do. It can show a countdown, play soft music, open a map at the venue and collect a reply — all from a phone browser, with nothing to install.",
    "Ours are designed for Indian weddings first: several functions, regional wording and family names handled gracefully. See a free preview with your names before you pay.",
  ],
  "whatsapp-wedding-invitation": [
    "Most wedding invitations in India are now delivered on WhatsApp, which is why the format matters. Forwarded images get compressed, PDFs are awkward on a small screen, and details get buried in a long group chat. A single link does better: it opens fast, looks the same for everyone and always shows the latest details.",
    "When you share the link, WhatsApp shows a preview with your names and date, so guests know what it is before they tap. Add a short, warm line of your own and send it to family groups, friends and colleagues — each can open it without installing anything.",
  ],
  "wedding-invitation-cost-india": [
    "Printed wedding cards are priced per card, so the bill rises with your guest list — and the printing, packing and delivery add up. A wedding invitation website is priced once: ₹1,299 for a designed, personalised page that can be shared with an unlimited number of guests. As a simple example, if a printed card costs ₹50 and you send 300, that is ₹15,000 before delivery; a digital invitation is a fraction of that, and you can still print a few for elders.",
    "There is no extra fee for personalisation and no per-guest charge. You see a free preview before you pay, and delivery is usually in 2–3 working days.",
  ],
  "wedding-website-with-rsvp-india": [
    "RSVP is the part of an Indian wedding that is hardest to do on paper: relatives reply by phone to different people, and headcounts are never certain. A wedding website with RSVP collects replies in one place, so you can see who is coming to which function.",
    "That helps with the caterer, the seating, the return gifts and the hotel block. Guests reply from their phone in a few taps — no forms to print and no apps to install.",
  ],
  "wedding-invitation-video-india": [
    "A wedding invitation video is a short, animated film with your names, date and venue, sized for WhatsApp and Instagram. It is quick to share and fun to watch, and many couples pair it with a website for the details.",
    "Videos start at ₹399. If you want the schedule, maps and RSVP too, choose a wedding invitation website and share the video alongside the link.",
  ],
  "hindi-wedding-invitation-website": [
    "A Hindi wedding invitation feels most natural in the script your family uses — Devanagari text with the traditional opening shlok and blessings, and English alongside for cousins and friends who prefer it.",
    "We set the wording exactly as you write it and place each ceremony on its own card, so the invitation reads like your printed shaadi card but opens on every phone.",
  ],
  "marathi-wedding-invitation-website": [
    "A Marathi lagna patrika has its own rhythm — blessings, the names of both families and the order of the ceremonies from Halad to Lagna. A wedding invitation website can keep all of that in Devanagari, and add maps and RSVP on top.",
    "Share one link in the family group and relatives in Pune, Mumbai, Nagpur or abroad all see the same current details.",
  ],
  "destination-wedding-invitation-website": [
    "A destination wedding is mostly logistics — flights, stays, shuttles, what to wear for each event — and the invitation has to carry all of it. A website lets you put the schedule, the venues, the travel notes and the RSVP in one place.",
    "Guests plan with confidence, and you can add updates as plans firm up instead of sending another long message to the whole group.",
  ],
  "mehendi-haldi-sangeet-invitation": [
    "Pre-wedding functions often have smaller, different guest lists. Giving Mehendi, Haldi and Sangeet their own cards means each guest sees only what they are invited to — with the time, the venue and the dress-code note.",
    "Keep the celebratory mood with colour and music, and share the same link with everyone; the cards do the sorting.",
  ],
  "engagement-invitation-website-india": [
    "An engagement invitation is often the first one you send, and it sets the tone for the rest. A short, warm page with the date, the venue, a photo and a map is usually all you need.",
    "Later, the same page can grow into the full wedding website, so guests only need to remember one link.",
  ],
  "reception-invitation-website-india": [
    "A reception often has a different guest list from the wedding ceremony — colleagues, neighbours, extended family. A dedicated reception card, or a separate link, keeps the details clear for everyone without cluttering the main invitation.",
    "Add the venue map, parking note and dress code, and let guests RSVP so you can plan the seating.",
  ],
  "wedding-invitation-website-mumbai": cityBody("Mumbai", "compact, high-energy celebrations with guests travelling between suburbs and cities", "banquet halls, hotels and clubs across the city and its suburbs", "Marathi, Gujarati, Hindi and English"),
  "wedding-invitation-website-pune": cityBody("Pune", "traditional Marathi ceremonies and modern receptions, with guests from Mumbai and beyond", "lawns, mangal karyalayas, resorts and banquet halls across the city and its outskirts", "Marathi, Hindi and English"),
  "wedding-invitation-website-delhi": cityBody("Delhi", "large, multi-night celebrations with a long guest list and many pre-wedding functions", "banquets and farmhouses across Delhi NCR, Gurugram and Noida", "Hindi, Punjabi and English"),
  "wedding-invitation-website-bangalore": cityBody("Bangalore", "a mix of traditional and modern weddings, often with relatives travelling from other states", "kalyana mantapas, convention halls and resorts across the city and its outskirts", "Kannada, Tamil, Telugu, Hindi and English"),
};

/* ─────────────────────────────────── exports ────────────────────────────── */

export const extraIntentPages: IntentPage[] = [
  ...formatPages,
  ...communities.map(communityPage),
  ...newCities.map(cityPage),
];
