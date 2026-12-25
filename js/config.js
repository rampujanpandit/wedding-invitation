/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION
 * ----------------------------------------------------------------------------
 * Edit the values below with your real wedding details!
 * Every section on the page updates automatically from this single file.
 * ============================================================================
 */
window.WEDDING_CONFIG = {
  // Couple Details
  groom: {
    firstName: "Ram Pujan",
    fullName: "Ram Pujan Pandit",
    parents: "Son of Shri Shyam Lal Pandit",
  },
  bride: {
    firstName: "Rakhi",
    fullName: "Rakhi Kumari",
    parents: "Daughter of Shri Umesh Pandit & Smt. Madhu Devi",
  },

  // Hosts line above the formal invitation message
  hostsHeading: "Shri Shyam Lal Pandit & Family",

  // Sacred Header & Shloka
  invocation: "|| श्री गणेशाय नमः ||",
  shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",

  // Main Wedding Date (ISO format for live countdown)
  weddingDateISO: "2027-03-01T19:00:00+05:30",
  weddingDateDisplay: "Monday, 1 March 2027",
  weddingTimeDisplay: "7:00 pm onwards",
  venueShort: "Araila, Darbhanga, Bihar",
  venueFullAddress: "Village & Post Araila, Hanuman Nagar, Darbhanga, Bihar 847106",
  venueMapUrl: "https://www.google.com/maps/search/?api=1&query=26.100919424887653,85.75347642863629",
  dressCodeShort: "Hirapatti, Rajnagar, Madhubani",
  baraatDeparture: "Hirapatti, Rajnagar, Madhubani",
  baraatTimeNote: "Evening departure to Araila, Darbhanga",

  // Blessing & Family Message
  invitationIntro:
    "With the blessings of the Almighty, request the pleasure of your company at the wedding of their beloved son",
  eldersHeading: "The elders of both families — Madhubani & Darbhanga",
  elders: [
    {
      names: "Late Shri Ram Lakhan Pandit",
      relation: "Grandfather of Ram Pujan · Hirapatti, Madhubani",
    },
    {
      names: "Elders & Well-Wishers of Both Families",
      relation: "Hirapatti (Madhubani) & Araila (Darbhanga)",
    },
  ],

  // Invitation Note (revealed behind the carved temple doors)
  storyParagraphs: [
    "With the blessings of our elders and the grace of the Almighty, we warmly invite you and your family to join us for the wedding of Ram Pujan and Rakhi.",
  ],

  // Wedding Ceremonies / Events
  events: [
    {
      id: "matkor",
      theme: "matkor",
      date: "Saturday, 27 February 2027",
      dateISO: "2027-02-27T09:00:00+05:30",
      durationHours: 4,
      title: "Matkor",
      time: "9:00 am onwards",
      venue: "Hirapatti, Rajnagar",
      address: "Madhubani, Bihar 847235",
      note: "Traditional Matkor ceremony at our residence.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=26.427298084620123,86.17270455098901",
      timings: [],
      image: "assets/images/event-matkor.webp",
      video: "",
    },
    {
      id: "haldi-mehndi",
      theme: "haldi-mehndi",
      date: "Sunday, 28 February 2027",
      dateISO: "2027-02-28T11:00:00+05:30",
      durationHours: 6,
      title: "Haldi & Mehndi",
      time: "11:00 am onwards",
      venue: "Hirapatti, Rajnagar",
      address: "Madhubani, Bihar 847235",
      note: "Haldi & Mehndi rituals with family.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=26.427298084620123,86.17270455098901",
      timings: [],
      image: "assets/images/event-haldi-mehndi.webp",
      video: "",
    },
    {
      id: "wedding",
      theme: "wedding",
      date: "Monday, 1 March 2027",
      dateISO: "2027-03-01T19:00:00+05:30",
      durationHours: 5,
      title: "Shubh Vivah",
      time: "7:00 pm onwards",
      venue: "Araila, Hanuman Nagar",
      address: "Darbhanga, Bihar 847106",
      note: "Baraat departs from Hirapatti (Madhubani) to Araila (Darbhanga).",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=26.100919424887653,85.75347642863629",
      timings: [
        { time: "7:00 pm", label: "Baraat Prasthan (Hirapatti)" },
        { time: "8:30 pm", label: "Varmala (Araila)" },
        { time: "10:00 pm", label: "Pheras" },
        { time: "Morning", label: "Vidaai" },
      ],
      image: "assets/images/event-wedding.webp",
      video: "",
    },
  ],

  // Travel & Contact (exact GPS locations + direct Baraat directions)
  travelStay: {
    heading: "Travel & Contact",
    lead: "Exact map locations, Baraat route, and contact details.",
    locations: [
      {
        id: "groom-home",
        badge: "Groom’s Home",
        title: "Hirapatti, Rajnagar",
        subtitle: "Madhubani, Bihar 847235",
        eventsNote: "Matkor · Haldi & Mehndi · Baraat Departure",
        pinLabel: "Hirapatti",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=26.427298084620123,86.17270455098901",
        coords: "26.4273° N, 86.1727° E",
      },
      {
        id: "bride-home",
        badge: "Wedding Venue",
        title: "Araila, Darbhanga",
        subtitle: "Hanuman Nagar, Bihar 847106",
        eventsNote: "Shubh Vivah · 1 March 2027",
        pinLabel: "Araila",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=26.100919424887653,85.75347642863629",
        coords: "26.1009° N, 85.7535° E",
      },
    ],
    routeUrl:
      "https://www.google.com/maps/dir/?api=1&origin=26.427298084620123,86.17270455098901&destination=26.100919424887653,85.75347642863629&travelmode=driving",
    routeLabel: "View Baraat Route (Hirapatti → Araila)",
    transitNote: "✈️ Darbhanga Airport · 🚆 Darbhanga Jn · Madhubani / Rajnagar",
    items: [],
    contacts: [
      {
        name: "Shri Shyam Lal Pandit",
        role: "Groom’s Father · Hirapatti, Madhubani",
        phone: "+919968054900",
        display: "+91 99680 54900",
      },
    ],
  },

  // Photo Gallery (replace with your own photos inside assets/images/gallery/)
  gallery: [
    {
      caption: "The Sacred Jaimala",
      subtitle: "Exchanging garlands beneath the palace arch",
      palette: ["#7f2f2b", "#d9a25f", "#f9ead7"],
      motif: "lotus",
      image: "assets/images/gallery/engagement.webp",
    },
    {
      caption: "A new beginning",
      subtitle: "Two families united in blessings and grace",
      palette: ["#5a1f28", "#c87b4a", "#f6d7b0"],
      motif: "arch",
      image: "assets/images/gallery/sunset.webp",
    },
    {
      caption: "Counting the days",
      subtitle: "Diyas, jasmine & twilight blessings",
      palette: ["#2e473b", "#d1a158", "#f6e7d4"],
      motif: "peacock",
      image: "assets/images/gallery/balcony.webp",
    },
  ],

  // Wedding Hashtag
  hashtag: "#RamPujanWedsRakhi",

  // Optimized WebP Artwork Assets
  assets: {
    heroImage: "assets/images/hero-palace.webp",
    heroVideo: "", // Optional Phase B: "assets/videos/hero-loop.mp4"
    ganeshImage: "assets/images/ganesh.webp?v=3",
    peacockImage: "assets/images/peacock-garden.webp",
    footerImage: "assets/images/elephants-footer.webp",
    youtubeVideoId: "", // Pure background audio mode (no video box)
    musicSrc: "assets/music/wedding-music.mp3", // "Ekadantaya Vakratundaya flute.mp3"
  },
};
