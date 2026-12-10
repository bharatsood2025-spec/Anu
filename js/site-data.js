/* =====================================================================
   GEM ART CLUB — WEBSITE CONTENT
   ---------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT to change the website.
   - Change text between the quotes "like this".
   - Prices are plain numbers (no ₹ sign, no commas): 1299
   - Dates are written as "YYYY-MM-DD", e.g. "2027-04-12"
   - To add an item, copy one { ... }, block, paste it below, edit it.
   - Leave image as "" if you don't have a photo yet: a branded
     placeholder is shown automatically.
   - payLink: paste a Razorpay Payment Page URL here. If it is left "",
     customers pay by UPI (QR + UPI ID below) and confirm on WhatsApp.
   See EDITING-GUIDE.md for step-by-step help.
   ===================================================================== */

const SITE = {
  name: "Gem Art Club",
  tagline: "Create. Connect. Sparkle.",

  /* ---------------- HERO (top banner) ---------------- */
  hero: {
    script: "An Indulgence in",
    title: "Creative Expression.",
    points: ["Premium Bedazzling Kits", "Creative Experiences", "Social Events"],
    image: "", // e.g. "images/hero.jpg" (wide photo, at least 1600px)
  },

  /* ---------------- 4 HIGHLIGHTS under the banner ----------------
     icon can be: "diamond", "sparkle", "heart", "gift" */
  features: [
    { icon: "diamond", title: "Luxury Kits", text: "Premium materials, curated designs." },
    { icon: "sparkle", title: "Creative Experiences", text: "Workshops, events & private socials." },
    { icon: "heart", title: "The Club", text: "A community of creative souls." },
    { icon: "gift", title: "Perfect for Gifting", text: "Thoughtful, unique, unforgettable." },
  ],

  /* ---------------- SHOP ---------------- */
  shopIntro: {
    eyebrow: "Featured Kits",
    title: "Your next creative obsession.",
    text: "Explore our curated collection of premium bedazzling kits, created for beginners, collectors, gifting and creative indulgence.",
  },
  products: [
    {
      name: "The Essential",
      price: 1999,
      subtitle: "Perfect for beginners",
      badge: "Bestseller", // small tag on the photo ("" for none)
      image: "",
      payLink: "",
      soldOut: false,
    },
    { name: "The Signature", price: 3499, subtitle: "Our most loved", badge: "", image: "", payLink: "", soldOut: false },
    { name: "The Atelier", price: 6999, subtitle: "For the true collectors", badge: "", image: "", payLink: "", soldOut: false },
    { name: "The Couture Box", price: 9999, subtitle: "The ultimate experience", badge: "", image: "", payLink: "", soldOut: false },
  ],

  /* ---------------- UPCOMING EVENTS ----------------
     Events whose date has passed are hidden automatically. */
  eventsIntro: {
    eyebrow: "Upcoming Events",
    title: "Create. Connect. Sparkle.",
    text: "From intimate creative nights to workshops, social gatherings and our signature bedazzling experiences — there's always something happening at Gem Art Club.",
  },
  events: [
    {
      title: "Bedazzling Workshop",
      date: "2027-04-12",
      time: "4:00 PM",
      city: "Pune",
      venue: "Venue to be announced",
      price: 699,
      memberPrice: "",   // e.g. 599, or "" for none
      seatsLeft: "",     // number, 0 = "Sold Out", "" = hide
      image: "",
      payLink: "",
    },
    { title: "Girls' Creative Night", date: "2027-04-19", time: "7:00 PM", city: "Mumbai", venue: "Venue to be announced", price: 799, memberPrice: "", seatsLeft: "", image: "", payLink: "" },
    { title: "Bedazzling Blind Date", date: "2027-04-26", time: "6:00 PM", city: "Pune", venue: "Venue to be announced", price: 899, memberPrice: "", seatsLeft: "", image: "", payLink: "" },
    { title: "Creative Social", date: "2027-05-03", time: "5:00 PM", city: "Bangalore", venue: "Venue to be announced", price: 749, memberPrice: "", seatsLeft: "", image: "", payLink: "" },
  ],

  /* ---------------- MEMBERSHIP ---------------- */
  membership: {
    eyebrow: "Join the Club",
    title: "Gem Art Club Membership",
    price: 1299,
    period: "year",
    text: "Become part of a community of creative souls — and get first access to everything we do.",
    benefits: [
      "Priority booking for all events & workshops",
      "Member-only prices on events and kits",
      "Exclusive members' socials",
      "Access to the members' community group",
      "A little welcome surprise",
    ],
    payLink: "", // e.g. "https://pages.razorpay.com/gemartclub-membership"
  },

  /* ---------------- GALLERY ----------------
     Photo:  { type: "image", src: "images/gallery/photo1.jpg", caption: "..." }
     Video:  { type: "youtube", id: "VIDEO_ID", caption: "..." }
     While this list is empty, branded "coming soon" tiles are shown. */
  galleryIntro: {
    title: "The Gem Gallery",
    text: "Real people. Real creations. Real moments.",
  },
  gallery: [],

  /* ---------------- ABOUT ---------------- */
  about: {
    script: "Our story",
    title: "About Gem Art Club",
    text: "Gem Art Club is a creative space for people who love a little sparkle. We create premium bedazzling kits, host workshops and social events, and bring together a community where anyone — first-timer or collector — can slow down, make something beautiful and meet people who love making things too.",
  },

  /* ---------------- FAQ ---------------- */
  faq: [
    { q: "Do I need any experience to join a workshop?", a: "Not at all! Every workshop is beginner-friendly and all materials are provided." },
    { q: "How do I register for an event?", a: "Click “Register” on any event, complete the payment and you're in. You'll receive a confirmation from us." },
    { q: "What does the membership include?", a: "Priority booking, member-only prices, exclusive socials and access to our community group — all for ₹1,299 a year." },
    { q: "Do you ship kits across India?", a: "Yes, we ship across India. Message us on WhatsApp for delivery timelines to your city." },
    { q: "Can I book a private event?", a: "Yes — birthdays, bachelorettes, team socials and more. Reach out on WhatsApp or email and we'll plan it with you." },
  ],

  /* ---------------- CONTACT ---------------- */
  contact: {
    phone: "+91 98765 43210",            // shown on the site
    whatsapp: "919876543210",            // country code + number, digits only
    email: "hello@gemartclub.in",
    instagram: "https://instagram.com/", // full profile link, or "" to hide
    city: "Pune · Mumbai · Bangalore",
  },

  /* ---------------- PAYMENTS (used when an item has no payLink) ---------------- */
  payments: {
    upiId: "yourname@okbank",
    upiName: "Gem Art Club",
    qrImage: "images/upi-qr.png", // save your UPI QR here ("" to hide)
  },
};
