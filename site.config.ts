import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Simmie Cake Shop",
  tagline: "Custom and eggless cakes in Oshawa, with delivery across Durham Region.",
  category: "Custom cakes",
  schemaType: "Bakery",
  area: "Oshawa, ON",
  siteUrl: "https://simmie-cake-shop-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#5d8f72" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Cakes in Oshawa",
    headline: "Custom and eggless cakes",
    subhead: "Simmie Cake Shop makes custom and eggless cakes in Oshawa, in 6, 8 or 10 inch sizes, plus cupcake cakes. Delivery is available to Oshawa, Whitby, Ajax, Courtice, Bowmanville and nearby. Send an Instagram message, email or WhatsApp to order.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/simmiecakeshop" },
    images: [
      { src: "/images/post-5.jpg", alt: "A chocolate cake with a Twenty Ate topper by Simmie Cake Shop", width: 1216, height: 1312 },
      { src: "/images/post-4.jpg", alt: "A birthday cake with red roses and a calendar plaque by Simmie Cake Shop", width: 1248, height: 1248 },
      { src: "/images/post-11.jpg", alt: "A square floral cake with hand-piped blooms by Simmie Cake Shop", width: 1086, height: 1448 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Custom and eggless cakes",
    "6, 8 or 10 inch sizes, plus cupcake cakes",
    "Flavour menu from classic to specialty",
    "Delivery across Durham Region",
  ],

  about: {
    title: "Welcome to Simmie Cake Shop",
    body: [
      "Simmie Cake Shop makes custom and eggless cakes in Oshawa, including floral cakes, cupcake cakes and celebration cakes in 6, 8 or 10 inch sizes.",
      "To order, send an Instagram message, email simmiecakeshop@gmail.com or use WhatsApp with the size, colour, theme, a reference photo, flavour, date, pickup time and a phone number. Delivery is available to Oshawa, Whitby, Ajax, Courtice, Bowmanville and nearby; ask about delivery charges. Gift items are listed on the sister account @simmiegifthouse.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A chocolate cake with a Twenty Ate topper by Simmie Cake Shop", width: 1216, height: 1312 },
  },

  menu: {
    label: "Menu",
    title: "Cakes and flavours",
    variant: "list",
    showPrices: false,
    priceNote: "Message, email or WhatsApp for a quote, including delivery charges. A price was shown on one recent cake post and is not a general starting price.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Custom cakes", description: "Available in 6, 8 or 10 inch sizes. Eggless cakes are available." },
          { name: "Cupcake cakes", description: "A cupcake cake was shown in a recent post." },
        ],
      },
      {
        title: "Classic flavours",
        items: [
          { name: "Vanilla" },
          { name: "Chocolate" },
          { name: "Red Velvet" },
          { name: "Marble" },
          { name: "Black Forest" },
        ],
      },
      {
        title: "Premium flavours",
        items: [
          { name: "Belgian Chocolate Truffle" },
          { name: "Ferrero Rocher" },
          { name: "Nutella" },
          { name: "Caramel Crunch" },
          { name: "KitKat" },
          { name: "Oreo" },
          { name: "Butterscotch" },
        ],
      },
      {
        title: "Fruit flavours",
        items: [
          { name: "Strawberry" },
          { name: "Pineapple" },
          { name: "Mango" },
          { name: "Blueberry" },
        ],
      },
      {
        title: "Specialty flavours",
        items: [
          { name: "Gulab Jamun" },
          { name: "Rasmalai" },
          { name: "Pistachio" },
        ],
      },
    ],
    footnote: "Email, WhatsApp or Instagram message to order. Ask about delivery charges for Oshawa, Whitby, Ajax, Courtice, Bowmanville and nearby.",
  },

  gallery: {
    title: "Recent cakes",
    items: [
      { src: "/images/post-5.jpg", width: 1216, height: 1312, alt: "A chocolate cake with a Twenty Ate topper by Simmie Cake Shop", caption: "A chocolate celebration cake", href: "https://www.instagram.com/p/DgWRGy2P_hy/" },
      { src: "/images/post-4.jpg", width: 1248, height: 1248, alt: "A birthday cake with red roses and a calendar plaque by Simmie Cake Shop", caption: "A birthday cake with roses", href: "https://www.instagram.com/p/DgWVXmsvBiH/" },
      { src: "/images/post-11.jpg", width: 1086, height: 1448, alt: "A square floral cake with hand-piped blooms by Simmie Cake Shop", caption: "A floral cake", href: "https://www.instagram.com/p/DdQQl9bluL2/" },
      { src: "/images/post-6.jpg", width: 1248, height: 1248, alt: "A Rick and Morty cupcake cake by Simmie Cake Shop", caption: "A cupcake cake", href: "https://www.instagram.com/p/DgWQ4E1Pkk5/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1440, alt: "A blue heart-shaped birthday cake by Simmie Cake Shop", caption: "A heart-shaped cake", href: "https://www.instagram.com/p/DgdblLkkqSV/" },
      { src: "/images/post-8.jpg", width: 1080, height: 1440, alt: "A floral cake with roses in a bakery box by Simmie Cake Shop", caption: "A floral celebration cake", href: "https://www.instagram.com/p/DgUHzdLDFaW/" },
      { src: "/images/post-10.jpg", width: 480, height: 852, alt: "A boxed cake with flowers by Simmie Cake Shop", caption: "A boxed celebration cake", href: "https://www.instagram.com/reel/DfvwWeuPQ_Z/" },
      { src: "/images/post-7.jpg", width: 480, height: 852, alt: "A chocolate cake with red roses by Simmie Cake Shop", caption: "A chocolate cake with roses", href: "https://www.instagram.com/reel/DgWPjYQPIV5/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "simmiecakeshop",
    embeds: ["https://www.instagram.com/p/DgWRGy2P_hy/", "https://www.instagram.com/p/DgWVXmsvBiH/", "https://www.instagram.com/p/DdQQl9bluL2/"],
  },

  order: {
    label: "How to order",
    title: "Order a cake",
    intro: "Send an Instagram message, email simmiecakeshop@gmail.com or use WhatsApp. Include the size (6, 8 or 10 inches), colour, theme, a reference photo, flavour, date, pickup time and a phone number. Delivery is available to Oshawa, Whitby, Ajax, Courtice, Bowmanville and nearby; ask about charges.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Simmie Cake Shop! I would like to place an order.\nSize (6, 8 or 10 inches):\nColour and theme:\nFlavour:\nDate and pickup or delivery:\nPhone number:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/simmiecakeshop" },
      { label: "Email Simmie Cake Shop", href: "mailto:simmiecakeshop@gmail.com" },
      { label: "Message on WhatsApp", href: "https://wa.me/message/KGB3ZDHFOOEHF1" },
    ],
    note: "Oshawa, ON. Delivery to Oshawa, Whitby, Ajax, Courtice, Bowmanville and nearby; ask about charges.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send an Instagram message, email simmiecakeshop@gmail.com or use WhatsApp, with the size, colour, theme, a reference photo, flavour, date, pickup time and a phone number." },
    { q: "Do you make eggless cakes?", a: "Yes. Custom and eggless cakes are both available." },
    { q: "What sizes do you offer?", a: "Cakes are available in 6, 8 or 10 inch sizes. Cupcake cakes are also available." },
    { q: "Do you deliver?", a: "Yes. Delivery is available to Oshawa, Whitby, Ajax, Courtice, Bowmanville and nearby. Ask about delivery charges." },
  ],

  contact: {
    title: "Contact",
    area: "Oshawa, ON",
    email: "simmiecakeshop@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/simmiecakeshop/" },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61574532292410" },
    ],
  },

  seo: {
    title: "Simmie Cake Shop | Custom cakes in Oshawa",
    description: "Custom and eggless cakes in Oshawa, in 6, 8 or 10 inch sizes, with delivery across Durham Region. Order by Instagram, email or WhatsApp.",
    keywords: ["Simmie Cake Shop", "Oshawa cakes", "eggless cakes Oshawa", "Durham Region custom cakes"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
