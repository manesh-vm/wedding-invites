// ============================================================
//  ONE CONFIG -> THREE SITES
//    invite.weyem.in     wedding (Muhurtham) + reception
//    marriage.weyem.in   Muhurtham only
//    reception.weyem.in  reception only
//  Edit the shared details below; everything marked [PLACEHOLDER]
//  is meant to be replaced. Per-site differences live in `variants`.
// ============================================================
window.WEDDING = {
  pageTitle: "Marriage of Manesh and Praseeda",

  // SEO / link previews. Used at build time.
  seo: {
    description: "With the blessings of God and our elders, Manesh and Praseeda joyfully invite you to their wedding. Find the date, time and venues here.",
    ogImage: "assets/images/og.jpg", // 1200x630 image shown in WhatsApp/Facebook link previews
    index: false,                    // false = personal page: noindex + hidden from Google & other crawlers
  },

  // Malayalam blessing shown at the top of the invitation (confirm with family)
  blessing: "ഹരിഃ ശ്രീ ഗണപതയേ നമഃ",

  hero: {
    eyebrow: "Together with their families",
    kicker: "joyfully invite you to the wedding of",
  },

  groom: {
    name: "Manesh",
    fullName: "Manesh Mohanan",
    photo: "assets/images/groom.jpg",
    parents: "S/o Mr. [Father] & Mrs. [Mother]", // [PLACEHOLDER]
    place: "[Hometown], Kerala",                 // [PLACEHOLDER]
  },
  bride: {
    name: "Praseeda",
    fullName: "Praseeda K.P",
    photo: "assets/images/bride.jpg",
    parents: "D/o Mr. [Father] & Mrs. [Mother]", // [PLACEHOLDER]
    place: "[Hometown], Kerala",                 // [PLACEHOLDER]
  },

  message: {
    title: "With joy in our hearts",
    body: [
      "With the blessings of God and the love of our elders, we joyfully invite you and your family to the wedding of our dear children.",
      "Your presence and blessings will make our day truly complete.",
    ],
  },

  // Two venues, referenced by `label` from the events below.
  venues: [
    {
      label: "Wedding",
      name: "[Wedding Venue Name]",                                  // [PLACEHOLDER]
      address: ["[Street / Landmark]", "[City], Kerala – [PIN]"],    // [PLACEHOLDER]
      mapQuery: "Kochi, Kerala",   // [PLACEHOLDER] use "lat,lng" (right-click the pin in Google Maps to copy) so the embedded map shows a marker
      mapLink: "https://www.google.com/maps/search/?api=1&query=Kochi%2C+Kerala", // [PLACEHOLDER] Google Maps -> Share -> Copy link
    },
    {
      label: "Reception",
      name: "Golden Auditorium",
      address: ["[Street / Landmark]", "[City], Kerala – [PIN]"],    // [PLACEHOLDER]
      mapQuery: "10.3322409,76.3437843", // coordinates give the embedded map a pin at the exact spot
      mapLink: "https://www.google.com/maps/search/?api=1&query=10.3322409%2C76.3437843", // works on desktop & phones (short maps.app.goo.gl links often fail on desktop)
    },
  ],

  // `iso` drives the countdown (IST = +05:30). The first event of a site is shown in the hero.
  events: [
    { name: "Muhurtham", day: "Sunday", date: "[DD] April 2027", time: "[00:00 AM]", iso: "2027-04-25T10:00:00+05:30", note: "The wedding ceremony", icon: "lamp", venue: "Wedding" },       // [PLACEHOLDER]
    { name: "Reception", day: "Sunday", date: "[DD] April 2027", time: "[00:00 PM]", iso: "2027-04-25T18:00:00+05:30", note: "An evening of celebration", icon: "star", venue: "Reception" }, // [PLACEHOLDER]
  ],

  closing: {
    line: "We look forward to celebrating with you",
    contacts: [
      { label: "Manesh", value: "+91 00000 00000" },   // [PLACEHOLDER] groom's number
      { label: "Praseeda", value: "+91 00000 00000" }, // [PLACEHOLDER] bride's number
    ],
    note: "With love from the families of Manesh & Praseeda",
  },

  // ---- Per-site differences. Each site shows only the listed events/venues. ----
  variants: {
    invite: {
      domain: "invite.weyem.in",
      events: ["Muhurtham", "Reception"],
    },
    marriage: {
      domain: "marriage.weyem.in",
      events: ["Muhurtham"],
      hero: { kicker: "joyfully invite you to the wedding ceremony of" },
      seo: { description: "Manesh and Praseeda joyfully invite you to their wedding ceremony. Find the date, time and venue here." },
    },
    reception: {
      domain: "reception.weyem.in",
      events: ["Reception"],
      pageTitle: "Wedding Reception of Manesh and Praseeda",
      hero: { kicker: "joyfully invite you to the wedding reception of" },
      message: {
        title: "Join us for an evening of celebration",
        body: [
          "With the blessings of God and the love of our elders, we joyfully invite you and your family to the wedding reception of our dear children.",
          "Your presence and blessings will make the evening truly special.",
        ],
      },
      seo: {
        description: "Manesh and Praseeda joyfully invite you to their wedding reception. Find the date, time and venue here.",
        ogImage: "assets/images/og-reception.jpg",
      },
    },
  },
};
