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
    firstName: "Raghav",
    fullName: "Raghav Sharma",
    parents: "Son of Shri Rajendra Sharma & Smt. Kavita Sharma",
  },
  bride: {
    firstName: "Riya",
    fullName: "Riya Tiwari",
    parents: "Daughter of Shri Prakash Tiwari & Smt. Meenakshi Tiwari",
  },

  // Hosts line above the formal invitation message
  hostsHeading: "Shri. Rajendra Sharma & Smt. Kavita Sharma",

  // Sacred Header & Shloka
  invocation: "|| श्री गणेशाय नमः ||",
  shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",

  // Main Wedding Date (ISO format for live countdown)
  weddingDateISO: "2027-03-01T19:30:00+05:30",
  weddingDateDisplay: "Monday, 1 March 2027",
  weddingTimeDisplay: "7:30 pm onwards",
  venueShort: "Jai Mahal Palace, Jaipur",
  venueFullAddress: "Jacob Rd, Civil Lines, Jaipur, Rajasthan 302006",
  venueMapUrl: "https://maps.google.com/?q=Jai+Mahal+Palace+Jaipur",
  dressCodeShort: "Festive yellows & greens · Cocktail glam · Traditional formal",

  // Blessing & Family Message
  invitationIntro:
    "With the blessings of the Almighty, request the pleasure of your company at the wedding of their beloved children",
  eldersHeading: "The elders of the Sharma and Tiwari families",
  elders: [
    {
      names: "Late Shri. Ramesh Chandra Sharma & Smt. Savitri Devi Sharma",
      relation: "Grandparents of Raghav",
    },
    {
      names: "Shri. Jagdish Prasad Tiwari & Late Smt. Shanti Devi Tiwari",
      relation: "Grandparents of Riya",
    },
  ],

  // Our Story (revealed behind the carved temple doors)
  storyParagraphs: [
    "We met on a rainy evening in Mumbai, sharing an umbrella and a plate of street chaat. One monsoon became many, one city became several, and somewhere along the way a friendship quietly turned into forever.",
    "Seven years later, Raghav proposed at the very same chaat stall, and now we can't wait to celebrate with the people we love most.",
  ],

  // Wedding Ceremonies / Events
  events: [
    {
      id: "mehndi",
      theme: "mehndi",
      date: "Saturday, 27 February 2027",
      dateISO: "2027-02-27T16:00:00+05:30",
      durationHours: 4,
      title: "Mehndi",
      time: "4:00 pm – 8:00 pm",
      venue: "The Marigold Courtyard, Jaipur",
      address: "Civil Lines",
      attire: "Festive yellows & greens",
      dressColors: ["#e3b82b", "#7a9e43", "#f08c2e", "#e85d75"],
      note: "An afternoon of henna, music, and marigolds.",
      mapUrl: "https://maps.google.com/?q=Civil+Lines+Jaipur",
      timings: [],
      image: "assets/images/event-mehndi.webp",
      video: "", // Optional Phase B: "assets/videos/event-mehndi.mp4"
    },
    {
      id: "sangeet",
      theme: "sangeet",
      date: "Sunday, 28 February 2027",
      dateISO: "2027-02-28T19:00:00+05:30",
      durationHours: 5,
      title: "Sangeet",
      time: "7:00 pm – late",
      venue: "Rambagh Lawns, Jaipur",
      address: "Bhawani Singh Rd",
      attire: "Cocktail glam",
      dressColors: ["#1d2b53", "#b82535", "#d4af37", "#5c2d5c"],
      note: "A night of performances, dancing, and celebration.",
      mapUrl: "https://maps.google.com/?q=Rambagh+Palace+Jaipur",
      timings: [],
      image: "assets/images/event-sangeet.webp",
      video: "", // Optional Phase B: "assets/videos/event-sangeet.mp4"
    },
    {
      id: "wedding",
      theme: "wedding",
      date: "Monday, 1 March 2027",
      dateISO: "2027-03-01T19:30:00+05:30",
      durationHours: 4,
      title: "The Wedding",
      time: "7:30 pm",
      venue: "Jai Mahal Palace, Jaipur",
      address: "Jacob Rd, Civil Lines",
      attire: "Traditional formal",
      dressColors: ["#8e1c24", "#e6c38d", "#f5e6d2", "#c99247"],
      note: "The ceremony, followed by dinner under the stars.",
      mapUrl: "https://maps.google.com/?q=Jai+Mahal+Palace+Jaipur",
      timings: [
        { time: "7:30 pm", label: "Baraat" },
        { time: "8:30 pm", label: "Varmala" },
        { time: "9:30 pm", label: "Pheras" },
        { time: "11:30 pm", label: "Vidaai" },
      ],
      image: "assets/images/event-wedding.webp",
      video: "", // Optional Phase B: "assets/videos/event-wedding.mp4"
    },
    {
      id: "reception",
      theme: "reception",
      date: "Tuesday, 2 March 2027",
      dateISO: "2027-03-02T20:00:00+05:30",
      durationHours: 4,
      title: "Reception",
      time: "8:00 pm",
      venue: "Rambagh Palace, Jaipur",
      address: "Bhawani Singh Rd",
      attire: "Black tie",
      dressColors: ["#1b1c26", "#e4c2b2", "#c9a24f", "#4a2232"],
      note: "Cocktails, dinner, and one last celebration together.",
      mapUrl: "https://maps.google.com/?q=Rambagh+Palace+Jaipur",
      timings: [],
      image: "assets/images/event-reception.webp",
      video: "", // Optional Phase B: "assets/videos/event-reception.mp4"
    },
  ],

  // Travel, Stay & Quick Host Contacts (for out-of-town guests)
  travelStay: {
    heading: "Travel & Stay",
    lead: "Everything out-of-town guests need for a smooth, joyful trip.",
    items: [
      {
        icon: "🏨",
        title: "Accommodation",
        detail: "Jai Mahal Palace & ITC Rajputana",
        note: "Mention “Sharma–Tiwari Wedding” for group rates.",
      },
      {
        icon: "✈️",
        title: "Airport & Train",
        detail: "Jaipur Int’l Airport (12 km) · Jaipur Jn (3 km)",
        note: "Complimentary shuttle pickups available from 27 Feb.",
      },
      {
        icon: "☀️",
        title: "Weather & Tips",
        detail: "Pleasant days (26°C) · Cool nights (13°C)",
        note: "Bring a light shawl or jacket for evening lawns.",
      },
    ],
    contacts: [
      {
        name: "Sharma Family Desk",
        role: "Groom’s Side",
        phone: "+919876543210",
        display: "+91 98765 43210",
      },
      {
        name: "Tiwari Family Desk",
        role: "Bride’s Side",
        phone: "+919876543211",
        display: "+91 98765 43211",
      },
    ],
  },

  // Photo Gallery (replace with your own photos inside assets/images/gallery/)
  gallery: [
    {
      caption: "Engagement day",
      subtitle: "Exchanging garlands beneath the palace arch",
      palette: ["#7f2f2b", "#d9a25f", "#f9ead7"],
      motif: "lotus",
      image: "assets/images/gallery/engagement.webp",
    },
    {
      caption: "Pre-wedding sunset",
      subtitle: "Golden colonnades & timeless vows",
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
  hashtag: "#RaghavWedsRiya",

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
