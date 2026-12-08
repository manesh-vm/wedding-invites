// ============================================================
//  FULL WEDDING INVITE  ->  invite.weyem.in
//  Edit the values below. Everything marked [PLACEHOLDER] is
//  meant to be replaced. Replace photos by dropping files into
//  src/assets/images/ and updating the paths here.
// ============================================================
window.WEDDING = {
  variant: "invite",
  pageTitle: "Bride & Groom — Wedding Invitation",

  // SEO / link previews (WhatsApp, Facebook, Google). Used at build time.
  seo: {
    description: "You are warmly invited to the wedding of Bride & Groom on [DD] April 2027. Find the date, time, venue and map here.", // [PLACEHOLDER]
    ogImage: "assets/images/og.png", // [PLACEHOLDER] 1200x630 image shown in link previews
    index: true,                     // false = ask search engines NOT to list this page (noindex)
    eventName: "Wedding of Bride & Groom", // [PLACEHOLDER]
  },

  // Malayalam blessing shown at the top of the invitation (confirm with family)
  blessing: "ഹരിഃ ശ്രീ ഗണപതയേ നമഃ",

  hero: {
    eyebrow: "Together with their families",
    kicker: "invite you to the wedding of",
  },

  bride: {
    name: "Bride",                       // [PLACEHOLDER]
    fullName: "Bride Full Name",         // [PLACEHOLDER]
    photo: "assets/images/bride.svg",    // [PLACEHOLDER] -> e.g. assets/images/bride.jpg
    parents: "D/o Mr. Father & Mrs. Mother", // [PLACEHOLDER]
    place: "Hometown, Kerala",           // [PLACEHOLDER]
  },
  groom: {
    name: "Groom",                       // [PLACEHOLDER]
    fullName: "Groom Full Name",         // [PLACEHOLDER]
    photo: "assets/images/groom.svg",    // [PLACEHOLDER]
    parents: "S/o Mr. Father & Mrs. Mother", // [PLACEHOLDER]
    place: "Hometown, Kerala",           // [PLACEHOLDER]
  },
  couplePhoto: "assets/images/couple.svg", // [PLACEHOLDER]

  message: {
    title: "With joy in our hearts",
    body: [
      "With the blessings of God and our elders, we joyfully invite you to celebrate the wedding of our dear children.",
      "Your presence and blessings will make our day truly complete.",
    ],
  },

  // Used for the countdown. [PLACEHOLDER] -> set the real date/time (IST = +05:30)
  dateISO: "2027-04-25T10:00:00+05:30",
  dateDisplay: {
    day: "Sunday",           // [PLACEHOLDER]
    date: "[DD] April 2027", // [PLACEHOLDER]
    short: "[DD] · 04 · 2027",
  },

  events: [
    { name: "Muhurtham", date: "[DD] April 2027", time: "[00:00 AM]", note: "The wedding ceremony", icon: "lamp" },
    { name: "Sadya", date: "[DD] April 2027", time: "[00:00 PM]", note: "Traditional Kerala feast", icon: "leaf" },
    { name: "Reception", date: "[DD] April 2027", time: "[00:00 PM]", note: "An evening of celebration", icon: "star" },
  ],

  venue: {
    name: "Venue Name",                              // [PLACEHOLDER]
    address: ["Street / Landmark", "City, Kerala – PIN"], // [PLACEHOLDER]
    // Map embed works without an API key. Use a place name/address or "lat,lng".
    mapQuery: "Kochi, Kerala",                       // [PLACEHOLDER]
    // Paste the "Share → Copy link" URL from Google Maps for the exact pin.
    mapLink: "https://www.google.com/maps/search/?api=1&query=Kochi%2C+Kerala", // [PLACEHOLDER]
  },

  closing: {
    line: "We look forward to celebrating with you",
    contacts: [
      { label: "Groom's family", value: "+91 00000 00000" }, // [PLACEHOLDER]
      { label: "Bride's family", value: "+91 00000 00000" },  // [PLACEHOLDER]
    ],
    note: "With best compliments from family & friends",
  },
};
