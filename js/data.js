/* ============================================================================
   SHAYANA BEAUTY SPA AND BARBER SHOP — VERIFIED BUSINESS DATA & CONTENT
   Single source of truth so owners can effortlessly update prices, photos,
   email, address, and reviews when launching live.
   ============================================================================ */

window.SHAYANA_DATA = {
  business: {
    name: "Shayana Beauty Spa and Barber Shop",
    shortName: "Shayana",
    subtitle: "Beauty Spa & Barber Shop",
    city: "Lusaka",
    country: "Zambia",
    timezone: "Africa/Lusaka",
    phoneDisplay: "+260 964 426 410",
    phoneRaw: "260964426410",
    email: null, // Not provided — leave null until owner supplies an official email
    streetAddress: null, // Add confirmed street address here if desired
    instagramHandle: "@spashayana",
    instagramUrl: "https://www.instagram.com/spashayana/",
    facebookLabel: "Spa Shayana",
    facebookUrl: "https://www.facebook.com/search/top?q=Spa%20Shayana%20Lusaka",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61549.170763699236!2d28.291486121679686!3d-15.38605999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19408b23009d695b%3A0xe5cab3539c3b0819!2sShayana%20Beauty%20Spa%20and%20Barber%20Shop!5e0!3m2!1sen!2szm!4v1797846310477!5m2!1sen!2szm",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Shayana+Beauty+Spa+and+Barber+Shop+Lusaka",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Shayana+Beauty+Spa+and+Barber+Shop+Lusaka",
    taglines: [
      "Relax. Refresh. Reinvent your look.",
      "Your glow is our priority."
    ],
    hours: [
      { dayIndex: 1, day: "Monday", open: "09:30", close: "18:30", label: "9:30 am – 6:30 pm" },
      { dayIndex: 2, day: "Tuesday", open: "09:30", close: "18:30", label: "9:30 am – 6:30 pm" },
      { dayIndex: 3, day: "Wednesday", open: "09:30", close: "18:30", label: "9:30 am – 6:30 pm" },
      { dayIndex: 4, day: "Thursday", open: "09:30", close: "18:30", label: "9:30 am – 6:30 pm" },
      { dayIndex: 5, day: "Friday", open: "09:30", close: "18:30", label: "9:30 am – 6:30 pm" },
      { dayIndex: 6, day: "Saturday", open: "09:30", close: "18:30", label: "9:30 am – 6:30 pm" },
      { dayIndex: 0, day: "Sunday", open: "11:00", close: "17:30", label: "11:00 am – 5:30 pm" }
    ],
    holidayNote: "Public holiday hours may differ — please confirm via WhatsApp before visiting."
  },

  // Exact 13 verified services from the business description.
  // Prices are intentionally null ("Price on enquiry") until the owner supplies confirmed rates.
  services: [
    {
      id: "hair-cut",
      name: "Hair Cut",
      category: "hair",
      categoryLabel: "Hair & Barbering",
      description:
        "Precision cuts and clean finishes tailored to your face shape, hair texture, and personal style.",
      price: null,
      featured: true,
      icon: "scissors"
    },
    {
      id: "hair-styling",
      name: "Hair Styling",
      category: "hair",
      categoryLabel: "Hair & Barbering",
      description:
        "Polished everyday looks, sleek blow-dries, and event-ready styling crafted for lasting hold and movement.",
      price: null,
      featured: true,
      icon: "spark"
    },
    {
      id: "hair-colour",
      name: "Hair Colour",
      category: "hair",
      categoryLabel: "Hair & Barbering",
      description:
        "Rich tones, natural refreshes, and expressive colour transformations guided by a personal consultation.",
      price: null,
      featured: false,
      icon: "palette"
    },
    {
      id: "hair-spa",
      name: "Hair Spa",
      category: "hair",
      categoryLabel: "Hair & Barbering",
      description:
        "Deep conditioning rituals designed to restore moisture, calm the scalp, and revive dull or tired strands.",
      price: null,
      featured: true,
      icon: "droplet"
    },
    {
      id: "hair-massage",
      name: "Hair Massage",
      category: "hair",
      categoryLabel: "Hair & Barbering",
      description:
        "Unwinding scalp and hair massage therapy that eases everyday tension while nourishing roots.",
      price: null,
      featured: false,
      icon: "leaf"
    },
    {
      id: "hair-smoothing",
      name: "Hair Smoothing",
      category: "hair",
      categoryLabel: "Hair & Barbering",
      description:
        "Frizz-taming smoothing treatments for softer, silkier, more manageable hair with effortless shine.",
      price: null,
      featured: false,
      icon: "wave"
    },
    {
      id: "facial",
      name: "Facial",
      category: "skin",
      categoryLabel: "Skin & Facials",
      description:
        "Rejuvenating facial care focused on gentle cleansing, balanced hydration, and a luminous, refreshed complexion.",
      price: null,
      featured: true,
      icon: "sun"
    },
    {
      id: "face-massage",
      name: "Face Massage",
      category: "skin",
      categoryLabel: "Skin & Facials",
      description:
        "Soothing facial massage to release jawline tension, refresh tired skin, and promote a natural rested glow.",
      price: null,
      featured: false,
      icon: "feather"
    },
    {
      id: "manicure",
      name: "Manicure",
      category: "nails",
      categoryLabel: "Hands, Feet & Nails",
      description:
        "Detailed nail shaping, cuticle grooming, and polished finishing for clean, cared-for hands.",
      price: null,
      featured: true,
      icon: "gem"
    },
    {
      id: "pedicure",
      name: "Pedicure",
      category: "nails",
      categoryLabel: "Hands, Feet & Nails",
      description:
        "Restorative foot care, gentle exfoliation, and neat nail finishing for soft, refreshed soles.",
      price: null,
      featured: false,
      icon: "lotus"
    },
    {
      id: "nail-art",
      name: "Nail Art",
      category: "nails",
      categoryLabel: "Hands, Feet & Nails",
      description:
        "Custom nail detailing — from minimalist neutral accents to expressive statement designs.",
      price: null,
      featured: true,
      icon: "brush"
    },
    {
      id: "threading",
      name: "Threading",
      category: "finishing",
      categoryLabel: "Threading & Waxing",
      description:
        "Clean, accurate hair removal ideal for sculpted brows and delicate facial contours.",
      price: null,
      featured: false,
      icon: "line"
    },
    {
      id: "waxing",
      name: "Waxing",
      category: "finishing",
      categoryLabel: "Threading & Waxing",
      description:
        "Smooth, careful waxing performed with attention to comfort, hygiene, and skin softness.",
      price: null,
      featured: false,
      icon: "shield"
    }
  ],

  categories: [
    { id: "all", label: "All Treatments" },
    { id: "hair", label: "Hair & Barbering" },
    { id: "skin", label: "Skin & Facials" },
    { id: "nails", label: "Hands, Feet & Nails" },
    { id: "finishing", label: "Threading & Waxing" }
  ],

  // Illustrative studio lookbook (swap URLs with Shayana's original photography before final public launch)
  gallery: [
    {
      id: "look-barber-lounge",
      src: "assets/gallery-barber-lounge.jpg",
      alt: "Warm brick and leather barbering lounge with pendant lighting",
      title: "The Grooming Lounge",
      category: "hair",
      categoryLabel: "Hair & Barber",
      serviceRef: "Hair Cut",
      aspect: "wide"
    },
    {
      id: "look-barber",
      src: "assets/experience-barber.jpg",
      alt: "Precision barbering and scissor detailing in warm moody lighting",
      title: "Precision Detailing",
      category: "hair",
      categoryLabel: "Hair & Barber",
      serviceRef: "Hair Cut",
      aspect: "tall"
    },
    {
      id: "look-facial",
      src: "assets/experience-spa.jpg",
      alt: "Restorative facial mask spa ritual in warm golden light",
      title: "Restorative Facial Ritual",
      category: "spa",
      categoryLabel: "Spa & Skin",
      serviceRef: "Facial",
      aspect: "tall"
    },
    {
      id: "look-nails",
      src: "assets/service-nails.jpg",
      alt: "Luxury obsidian and tortoiseshell manicure and nail art with gold ring",
      title: "Signature Nail Artistry",
      category: "nails",
      categoryLabel: "Nails & Finishing",
      serviceRef: "Nail Art",
      aspect: "square"
    },
    {
      id: "look-hair",
      src: "assets/service-hair.jpg",
      alt: "Sleek monochrome hair styling salon stations and large architectural mirrors",
      title: "Hair Studio & Mirrors",
      category: "hair",
      categoryLabel: "Hair & Barber",
      serviceRef: "Hair Styling",
      aspect: "wide"
    },
    {
      id: "look-ritual",
      src: "assets/about-ritual.jpg",
      alt: "Soothing hands-on massage ritual in a calm minimalist spa setting",
      title: "Calm Massage Therapy",
      category: "spa",
      categoryLabel: "Spa & Skin",
      serviceRef: "Hair Massage",
      aspect: "square"
    },
    {
      id: "look-tools",
      src: "assets/gallery-tools.jpg",
      alt: "Curated barber shears, combs, and brush laid neatly on fresh white linen",
      title: "Tools of the Craft",
      category: "hair",
      categoryLabel: "Hair & Barber",
      serviceRef: "Hair Cut",
      aspect: "wide"
    }
  ],

  faqs: [
    {
      q: "How do I book an appointment at Shayana?",
      a: "You can tap any service on this page to add it to your booking list, then send your preferred day and time straight to us on WhatsApp (+260 964 426 410). You can also call us directly during opening hours."
    },
    {
      q: "How does pricing work?",
      a: "Because hair length, colour goals, nail art complexity, and treatment combinations vary from guest to guest, we confirm exact pricing directly via WhatsApp or during a quick in-person consultation before your service begins."
    },
    {
      q: "Can I book multiple services in one visit?",
      a: "Yes. Use the “+ Add” button on as many treatments as you like — for example, pairing a Hair Cut with a Facial or a Manicure and Pedicure — and send the complete list in one WhatsApp enquiry."
    },
    {
      q: "What are your opening hours?",
      a: "We are open Monday to Saturday from 9:30 am to 6:30 pm, and Sundays from 11:00 am to 5:30 pm. Public holiday hours may differ, so please confirm via WhatsApp ahead of holiday visits."
    },
    {
      q: "Do you welcome both spa and barbering guests?",
      a: "Yes. Shayana brings beauty spa treatments (facials, hair spa, smoothing, manicure, pedicure, nail art, threading, and waxing) together with barbering and hair styling under one calm roof in Lusaka."
    },
    {
      q: "Where can I see your latest updates and work?",
      a: "Follow @spashayana on Instagram or search for Spa Shayana on Facebook for our latest updates, styling inspiration, and announcements."
    }
  ]
};
