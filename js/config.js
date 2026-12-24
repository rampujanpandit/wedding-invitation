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
  venueMapUrl: "https://maps.google.com/?q=Araila+Hanuman+Nagar+Darbhanga+Bihar",
  dressCodeShort: "Traditional yellow & kesariya · Festive yellows & greens · Traditional formal",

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

  // Union of Two Families (revealed behind the carved temple doors)
  storyParagraphs: [
    "With the grace of the Almighty and the blessings of our elders, two families from Madhubani and Darbhanga came together in trust, tradition, and warmth to arrange this auspicious Mithila union.",
    "As Ram Pujan and Rakhi begin their lifelong journey together, we seek your gracious presence, love, and heartfelt blessings to make this sacred occasion truly memorable.",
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
      attire: "Traditional yellow, kesariya & red",
      dressColors: ["#f2b82b", "#d95b1e", "#9e1f24", "#3d6b42"],
      note: "With Maithili mangal geet, prayers to Dharti Maa, and blessings of elders — the auspicious beginning of the wedding rituals.",
      mapUrl: "https://maps.google.com/?q=Hirapatti+Rajnagar+Madhubani+Bihar",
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
      attire: "Festive yellows & greens",
      dressColors: ["#e3b82b", "#7a9e43", "#f08c2e", "#e85d75"],
      note: "A joyful day of haldi blessings, henna, dholak geet, and family warmth.",
      mapUrl: "https://maps.google.com/?q=Hirapatti+Rajnagar+Madhubani+Bihar",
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
      attire: "Traditional formal",
      dressColors: ["#8e1c24", "#e6c38d", "#f5e6d2", "#c99247"],
      note: "Baraat departs from Hirapatti, Madhubani to Araila, Darbhanga — followed by sacred rituals, dinner, and blessings of elders.",
      mapUrl: "https://maps.google.com/?q=Araila+Hanuman+Nagar+Darbhanga+Bihar",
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

  // Travel, Stay & Quick Host Contacts (for out-of-town guests)
  travelStay: {
    heading: "Travel & Stay",
    lead: "Everything out-of-town guests need for a smooth, joyful trip to Mithila.",
    items: [
      {
        icon: "🏨",
        title: "Accommodation",
        detail: "Darbhanga & Madhubani",
        note: "Please contact the family desk for guest stay and arrangements.",
      },
      {
        icon: "✈️",
        title: "Airport & Train",
        detail: "Darbhanga Airport · Darbhanga Jn · Madhubani / Rajnagar",
        note: "Easy road connectivity between Hirapatti (Madhubani) and Araila (Darbhanga).",
      },
      {
        icon: "☀️",
        title: "Weather & Tips",
        detail: "Pleasant days (27°C) · Cool nights (14°C)",
        note: "Carry a light shawl for late-evening rituals.",
      },
    ],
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
    ganeshImage: "assets/images/ganesh.webp",
    peacockImage: "assets/images/peacock-garden.webp",
    footerImage: "assets/images/elephants-footer.webp",
    youtubeVideoId: "", // Pure background audio mode (no video box)
    musicSrc: "assets/music/wedding-music.mp3", // "Ekadantaya Vakratundaya flute.mp3"
  },
};
