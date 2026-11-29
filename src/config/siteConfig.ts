/**
 * Centralized Site and Business Configuration
 * All contact details and business rules are centrally maintained here for quick edits.
 */

export const siteConfig = {
  name: "Sri Caterers",
  fullName: "Sri Caterers - The Event Management Company",
  tagline: "Authentic Tamil Nadu Catering & Royal Event Management",
  motto: "Good Food • Good Mood • Great Memories",
  proprietor: "Srinivasan .R, B.Com.",
  phone: "+91 86081 88101",
  displayPhone: "+91 86081 88101",
  rawPhone: "8608188101",
  whatsappNumber: "918608188101",
  whatsappUrl: "https://wa.me/918608188101?text=Hello%20Sri%20Caterers,%20I%20would%20like%20to%20enquire%20about%20catering%20services%20for%20my%20event.",
  email: "sricateres001@gmail.com",
  instagramHandle: "@sri_catereres",
  instagramUrl: "https://www.instagram.com/sri_catereres",
  
  locations: {
    primary: "Tamil Nadu and Bangalore",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600049 / 600011",
    fullAddress: "Villivakkam & Perambur Hub, Chennai, Tamil Nadu, India",
    coordinates: "13°06'40.4\"N 80°15'31.2\"E",
    lat: 13.1112072,
    lng: 80.2586718,
    googleMapsUrl: "https://www.google.com/maps/place/13%C2%B006'40.4%22N+80%C2%B015'31.2%22E/@13.1112072,80.2560969,17z/data=!3m1!4b1!4m4!3m3!8m2!3d13.1112072!4d80.2586718?entry=ttu",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=13.1112072,80.2586718",
    coverage: "Chennai Metropolitan, Bangalore, Tiruvallur, Kanchipuram, Chengalpattu, Vellore & destination weddings across Tamil Nadu"
  },

  timings: "Monday to Sunday: 7:00 AM – 10:00 PM IST",
  
  badges: [
    { label: "100% Halal Available", color: "leaf" },
    { label: "Authentic Wood-Fire Biryani", color: "turmeric" },
    { label: "Traditional Banana-Leaf Feasts", color: "leaf" },
    { label: "Complete Event Management", color: "maroon" },
    { label: "Hygienic Kitchens & Service Boys", color: "turmeric" }
  ],

  highlights: [
    {
      title: "Freshly Prepared",
      description: "Cooked fresh on the event day using purest cold-pressed oils, farm-fresh vegetables, and premium spices.",
      simpleDesc: "Cooked fresh on event day with pure cold-pressed oils & fresh vegetables."
    },
    {
      title: "Traditional Taste",
      description: "Time-tested recipes handed down through generations of Tamil culinary masters.",
      simpleDesc: "Authentic Tamil recipes perfected over generations."
    },
    {
      title: "Perfect For All Occasions",
      description: "From intimate 50-guest family poojas to grand 2,000+ guest wedding receptions.",
      simpleDesc: "50 to 2,000+ guests for poojas, weddings & celebrations."
    },
    {
      title: "Affordable & Transparent",
      description: "Packages starting from ₹250/- per leaf up to grand all-inclusive ₹1.98 Lakh celebration packages. Tiered complimentary live counters for 100 to 800+ guests.",
      simpleDesc: "Packages from ₹250/leaf up to grand ₹1.98 Lakh combos."
    }
  ],

  eventTypes: [
    {
      id: "wedding",
      name: "Wedding",
      tamil: "திருமணம்",
      shortDesc: "Muhurtham feasts & grand wedding banquets"
    },
    {
      id: "engagement",
      name: "Engagement",
      tamil: "நிச்சயதார்த்தம்",
      shortDesc: "Family ring ceremony & festive lunch"
    },
    {
      id: "reception",
      name: "Reception",
      tamil: "வரவேற்பு",
      shortDesc: "Grand evening buffets & live food counters"
    },
    {
      id: "seemantham",
      name: "Baby Shower / Seemantham",
      tamil: "சீமந்தம்",
      shortDesc: "Traditional 5-variety rice & sweet feasts"
    },
    {
      id: "birthday",
      name: "Birthday Party",
      tamil: "பிறந்த நாள்",
      shortDesc: "Live snack stalls & delicious dinner buffets"
    },
    {
      id: "manjal-neerattu",
      name: "Puberty Function",
      tamil: "மஞ்சள் நீராட்டு விழா",
      shortDesc: "Traditional family feast & celebratory meals"
    },
    {
      id: "housewarming",
      name: "Housewarming (Grahapravesam)",
      tamil: "புதுமனை புகுவிழா",
      shortDesc: "Morning pooja, hot tiffin & festive lunch"
    },
    {
      id: "corporate",
      name: "Corporate Gathering",
      tamil: "கார்ப்பரேட் நிகழ்வு",
      shortDesc: "Professional buffets & conference lunches"
    },
    {
      id: "temple-festival",
      name: "Temple Pooja & Annadhanam",
      tamil: "கோவில் அன்னதானம்",
      shortDesc: "Sacred temple feasts & Annadhanam service"
    },
    {
      id: "party",
      name: "Family Get-Together",
      tamil: "பார்ட்டி",
      shortDesc: "Intimate family gatherings & custom menus"
    }
  ]
};
