/**
 * Long-form guides. These are the pages other wedding sites, bloggers and
 * planners can honestly link to, and they capture the "how to / what to write"
 * searches that come before a person is ready to buy.
 */

export type GuideSection = {
  h: string;
  p?: string[];
  list?: string[];
  /** Ordered list when true. */
  ordered?: boolean;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Short line under the title on the index page. */
  teaser: string;
  updated: string; // ISO date
  readMinutes: number;
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Intent-page slugs to link to at the end. */
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: "wedding-invitation-wording-english-hindi-marathi",
    title: "Wedding Invitation Wording: English, Hindi & Marathi Samples",
    description:
      "What to write on a wedding invitation — ready-to-use wording in English, Hindi and Marathi for traditional, modern and WhatsApp invites, with tips on names, dates and RSVP.",
    teaser: "Ready-to-use wording for traditional, modern and WhatsApp invitations.",
    updated: "2026-12-13",
    readMinutes: 6,
    intro:
      "The words on a wedding invitation do two jobs: they invite warmly, and they answer the questions every guest has — who, when, where and what to wear. Here is how to write both, with samples you can adapt in English, Hindi and Marathi.",
    sections: [
      {
        h: "What every wedding invitation should include",
        list: [
          "The names of the couple (and, for traditional cards, of both families)",
          "The date and day of the week, and the muhurat or start time",
          "The venue name, city and a map link",
          "Each function with its own time — Mehendi, Haldi, Sangeet, Wedding, Reception",
          "An RSVP line with a date and a contact number or button",
          "A blessing or opening line, if it is part of your family tradition",
        ],
      },
      {
        h: "English wording: traditional",
        p: [
          "With the blessings of our families, we request the pleasure of your company at the wedding of Aarav and Kanika, on Friday, 20 February 2027, at 7:30 pm, at The Grand Lawns, Pune. Dinner will follow. Your presence will make our celebration complete.",
        ],
      },
      {
        h: "English wording: modern and warm",
        p: [
          "We are getting married — and we would love you to be there. Join us for Aarav & Kanika's wedding celebrations on 20 February 2027 in Pune. Open the invitation for every event, the venue map and to let us know you are coming.",
        ],
      },
      {
        h: "Hindi wording (Devanagari)",
        p: [
          "परिवार के आशीर्वाद से, हमारे पुत्र आरव और पुत्री कनिका के शुभ विवाह के अवसर पर आप सपरिवार सादर आमंत्रित हैं। विवाह: शुक्रवार, 20 फ़रवरी 2027, सायं 7:30 बजे। स्थान: द ग्रैंड लॉन्स, पुणे। आपकी उपस्थिति हमारे लिए सम्मान की बात होगी।",
        ],
      },
      {
        h: "Marathi wording (Devanagari)",
        p: [
          "आमच्या कुटुंबीयांच्या आशीर्वादाने, आरव आणि कनिका यांच्या शुभविवाहानिमित्त आपण सहकुटुंब उपस्थित राहावे ही नम्र विनंती. विवाह: शुक्रवार, २० फेब्रुवारी २०२७, सायंकाळी ७:३० वाजता. स्थळ: द ग्रँड लॉन्स, पुणे. आपल्या उपस्थितीने आमचा आनंद द्विगुणित होईल.",
        ],
      },
      {
        h: "Short WhatsApp message to go with the link",
        p: [
          "Keep the message that carries your invitation link short, personal and clear about what it is: “Dear Mama-ji, we are getting married on 20 Feb in Pune and would love to have you with us. Our invitation is here — it has all the events, the map and RSVP: [link].”",
        ],
      },
      {
        h: "Tips that save you phone calls",
        list: [
          "Write the day of the week with the date; many guests plan around it",
          "Give the muhurat time separately from the dinner time",
          "Name the function, not just the venue — “Sangeet, 8 pm”",
          "Put a dress-code line on each function if it matters",
          "Add an RSVP-by date so replies arrive in time for the caterer",
        ],
      },
    ],
    faqs: [
      {
        q: "Should the wording be in English or the family language?",
        a: "Use both if your guest list is mixed. Many families put the traditional wording in Hindi or Marathi and a short English line for younger relatives and friends.",
      },
      {
        q: "How formal should a digital wedding invitation be?",
        a: "As formal as your printed card would be. The medium is new but guests still take their cues from your tone, so keep the wording the way your family would say it.",
      },
      {
        q: "Can the wording be changed after I send the link?",
        a: "On a wedding invitation website, yes — you update the page and everyone who opens the link sees the latest version. That is not possible with a forwarded image or PDF.",
      },
    ],
    related: ["wedding-invitation-website-india", "hindi-wedding-invitation-website", "marathi-wedding-invitation-website"],
  },
  {
    slug: "how-to-send-wedding-invitation-on-whatsapp",
    title: "How to Send a Wedding Invitation on WhatsApp",
    description:
      "How to send a wedding invitation on WhatsApp the right way: image, PDF, video or link — what works, what to avoid, and how to message family, friends and colleagues.",
    teaser: "Image, PDF, video or link — which works best, and how to word the message.",
    updated: "2026-12-13",
    readMinutes: 5,
    intro:
      "Most wedding invitations in India are now delivered on WhatsApp. Done well it is personal and instant; done badly it is a forwarded image that gets lost in a group chat. Here is how to do it well.",
    sections: [
      {
        h: "Image, PDF, video or link: what to send",
        list: [
          "Image: easy, but WhatsApp compresses it and it cannot show a map, a schedule or RSVP",
          "PDF: keeps quality but is awkward to open on a small screen and cannot be updated",
          "Video: lovely to watch and easy to forward, but holds little practical detail",
          "Link to a wedding invitation website: opens on any phone, shows every function, map and RSVP, and can be corrected after you send it",
        ],
      },
      {
        h: "Step by step",
        ordered: true,
        list: [
          "Decide the guest groups: immediate family, extended family, friends, colleagues, neighbours",
          "Send to family first, a few weeks ahead of the first function, so they can plan travel",
          "Send personal messages to elders and close family rather than only a group forward",
          "Use a broadcast list or individual messages for large lists, instead of one huge group",
          "Add a line of your own above the link — a name and a reason you want them there",
          "Send a gentle reminder a week before the wedding with the RSVP link",
        ],
      },
      {
        h: "What the preview should look like",
        p: [
          "When you paste a link, WhatsApp shows a preview card with an image, a title and a short description. A wedding invitation website with proper social-sharing tags will show your names and date on that card, so guests know what it is before they tap. Check how the link looks by sending it to yourself first.",
        ],
      },
      {
        h: "Etiquette that families appreciate",
        list: [
          "Call or message elders personally as well as sending the link",
          "Do not add people to large groups without asking",
          "Send different links or messages for different functions if guest lists differ",
          "Avoid sending files that are too large for mobile data",
          "Thank people who reply, and keep the RSVP date visible",
        ],
      },
    ],
    faqs: [
      {
        q: "Is it acceptable to invite only on WhatsApp?",
        a: "For many guests, yes. For elders and very close family, most people still add a phone call or a small printed card.",
      },
      {
        q: "Will the link work for guests without smartphones?",
        a: "A wedding invitation website opens in any browser, but for guests who do not use smartphones, a phone call or a printed card is the kindest option.",
      },
      {
        q: "How far ahead should I send a digital wedding invitation?",
        a: "Four to six weeks before the first function is common for local guests, and earlier — eight weeks or more — for destination weddings or guests who must travel.",
      },
    ],
    related: ["whatsapp-wedding-invitation", "digital-wedding-invitation-india", "wedding-card-online-india"],
  },
  {
    slug: "digital-vs-printed-wedding-invitation-cost-india",
    title: "Digital vs Printed Wedding Invitation: What Each Costs in India",
    description:
      "Compare digital and printed wedding invitation costs in India — per-card printing, delivery, design fees and a wedding invitation website — and how to combine both sensibly.",
    teaser: "Where the money goes with printed cards, and what a digital invitation changes.",
    updated: "2026-12-13",
    readMinutes: 5,
    intro:
      "Printed cards are priced per card, so the total rises with every name on your list. A digital invitation is usually priced once. Here is how to compare the two honestly, and how many families now use both.",
    sections: [
      {
        h: "How printed invitations are priced",
        list: [
          "A cost per card that depends on paper, printing, inserts and boxes or envelopes",
          "Design and proof charges, sometimes separate",
          "Delivery or courier, especially for guests in other cities or countries",
          "Time: printing and delivery take weeks, and corrections mean reprinting",
        ],
        p: [
          "Because the cost is per card, a simple example makes the point: if a card costs ₹50 and you invite 300 households, the cards alone come to ₹15,000 before delivery. A premium card costs far more. Your own quotes will differ — ask your printer for a per-card price including everything.",
        ],
      },
      {
        h: "How digital invitations are priced",
        list: [
          "Image or PDF templates: often a small one-time fee, but fixed once sent",
          "Invitation video: typically a one-time fee, and good for sharing and social media",
          "Wedding invitation website: a one-time fee for a personalised page with events, maps, photos and RSVP, shared with any number of guests",
        ],
        p: [
          "At OurMoment every invitation website is ₹1,299 with personalisation included and a free preview before you pay. There is no charge per guest.",
        ],
      },
      {
        h: "What you cannot do with print",
        list: [
          "Correct a time or venue after cards are sent",
          "Collect RSVPs automatically",
          "Share a map that opens in one tap",
          "Reach guests in other countries the same day",
        ],
      },
      {
        h: "The sensible middle path",
        p: [
          "Many families print a small number of cards for elders and ceremonies — often with a QR code that opens the digital invitation — and send the link to everyone else. You keep the tradition where it matters, and you save on printing and delivery where it does not.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a digital invitation cheaper than a printed one?",
        a: "Usually, yes, because it is priced once rather than per card. The size of the saving depends on how many cards you would have printed and how premium they are.",
      },
      {
        q: "Will elders accept a digital invitation?",
        a: "Many do, especially with a personal phone call. Families who want to be safe print a few cards for elders and send the digital link to everyone else.",
      },
      {
        q: "Can I put a QR code on a printed card?",
        a: "Yes. A QR code that opens your wedding invitation website lets printed-card guests see the full schedule, maps and RSVP.",
      },
    ],
    related: ["wedding-invitation-cost-india", "digital-wedding-invitation-india", "wedding-invitation-website-india"],
  },
  {
    slug: "what-to-put-on-a-wedding-website-checklist",
    title: "What to Put on an Indian Wedding Website: A Practical Checklist",
    description:
      "A checklist of what to include on your wedding website in India — events, venues, travel, RSVP, dress code, photos and more — so guests never need to call and ask.",
    teaser: "Everything guests ask about, so they can find it without calling you.",
    updated: "2026-12-13",
    readMinutes: 5,
    intro:
      "A good wedding website answers questions before they are asked. Use this checklist to decide what goes on yours, in roughly the order guests look for it.",
    sections: [
      {
        h: "The essentials",
        list: [
          "Your names and the wedding date, at the very top",
          "A countdown or a clear date line",
          "A short welcome or blessing",
          "The list of functions in order",
        ],
      },
      {
        h: "For each function",
        list: [
          "Name (Mehendi, Haldi, Sangeet, Wedding, Reception)",
          "Date, start time and approximate end time",
          "Venue name, address and a map button",
          "Dress code or colour theme, if you have one",
          "Who it is for, if guest lists differ",
        ],
      },
      {
        h: "Practical information for guests",
        list: [
          "Where to stay, and any hotel block or discount",
          "How to reach the venue — airport, station, parking",
          "Shuttle or transport timings",
          "Weather and what to pack for destination weddings",
          "A contact person for questions on the day",
        ],
      },
      {
        h: "RSVP",
        list: [
          "An RSVP-by date",
          "A simple form: name, number of guests, which functions they will attend",
          "Space for food preferences or special requirements",
        ],
      },
      {
        h: "The personal touches",
        list: [
          "Your story, in a few lines",
          "A few photos — pre-wedding or engagement",
          "A song or soft background music, optional and easy to mute",
          "A note for elders and family",
        ],
      },
      {
        h: "Before you share it",
        ordered: true,
        list: [
          "Check every time, date and spelling — especially names and venue",
          "Open it on two or three different phones",
          "Test the map buttons and the RSVP",
          "Send it to a friend and ask what is unclear",
          "Share it with family first, then everyone else",
        ],
      },
    ],
    faqs: [
      {
        q: "How many photos should a wedding website have?",
        a: "A handful of good ones is better than a long gallery. Aim for the few photos that tell your story, and keep the page quick to load on mobile data.",
      },
      {
        q: "Should I put the full address and phone numbers online?",
        a: "Put the venue address and map. Add a contact number for one trusted person rather than many, and share private numbers directly with those who need them.",
      },
      {
        q: "Can I update the website after sharing the link?",
        a: "Yes, and that is a main advantage. Change a time or venue once and every guest who opens the link sees the update.",
      },
    ],
    related: ["wedding-website-with-rsvp-india", "wedding-website-builder-india", "wedding-invitation-website-india"],
  },
  {
    slug: "when-to-send-wedding-invitations-india-timeline",
    title: "When to Send Wedding Invitations in India: A Simple Timeline",
    description:
      "When to send wedding invitations in India — save the date, digital invitation, printed cards and reminders — with timelines for local, outstation and destination weddings.",
    teaser: "Save the date, the invitation and the reminder — and when each should go out.",
    updated: "2026-12-13",
    readMinutes: 4,
    intro:
      "Send too late and guests cannot travel; send too early and the date is forgotten. This timeline is a sensible starting point — adjust it for your family and your guest list.",
    sections: [
      {
        h: "Destination weddings or many guests travelling",
        list: [
          "About 3–4 months ahead: a save-the-date message with the date and city",
          "About 8 weeks ahead: the full digital invitation with travel and stay details",
          "About 4 weeks ahead: an RSVP reminder",
          "About 1 week ahead: a final reminder with the schedule and contact person",
        ],
      },
      {
        h: "Weddings in your own city, with mostly local guests",
        list: [
          "About 6 weeks ahead: share the digital invitation with family and close friends",
          "About 4 weeks ahead: friends, colleagues and neighbours",
          "About 1–2 weeks ahead: reminders for those who have not replied",
        ],
      },
      {
        h: "Printed cards",
        p: [
          "Printing and delivery take time, and cards for elders are often handed over in person. Order early, and deliver to elders and close relatives first. Many families send the digital link on the same day as the cards, so everyone has the same details.",
        ],
      },
      {
        h: "Tips",
        list: [
          "Fix the muhurat and venue before you send anything",
          "Send family first — they will be asked questions by everyone else",
          "Keep an RSVP date two to three weeks before the wedding",
          "Use the same link in every reminder so details stay consistent",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a save-the-date necessary?",
        a: "It is optional, but helpful for destination weddings and when many guests travel. A short message with the date and city is enough.",
      },
      {
        q: "Can I send a digital invitation before printed cards arrive?",
        a: "Yes. Many families share the link first so guests can plan, and hand over printed cards to elders when they are ready.",
      },
    ],
    related: ["destination-wedding-invitation-website", "nri-wedding-invitation-website", "digital-wedding-invitation-india"],
  },
];

export const guideMap: Record<string, Guide> = Object.fromEntries(guides.map((g) => [g.slug, g]));
