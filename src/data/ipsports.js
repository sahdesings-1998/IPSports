export const SITE_INFO = {
  name: "IPSPORTS",
  tagline: "Athletic Apparel, Redefined.",
  email: "sales@ipsports.uk",
  phone: "+44 (0)7595 694 893",
  location: "Manchester, UK",
  socials: [
    { name: "Instagram", href: "http://instagram.com/ipsports.uk" },
    { name: "Facebook", href: "https://www.facebook.com/Ipsports.uk" },
    { name: "X", href: "https://x.com/ipsports_uk" },
    { name: "TikTok", href: "https://www.tiktok.com/@ipsportsuk" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/ipsports" },
  ],
};

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Bespoke Design", href: "/services/bespoke-design" },
      { label: "Production", href: "/services/production" },
      { label: "Innovation", href: "/services/innovation" },
    ],
  },
  { label: "Fabrics", href: "/fabrics" },
  { label: "Experience", href: "/experience" },
];

export const HERO_DATA = {
  wordmark: "IPSPORTS",
  heading: "Bespoke Technical Teamwear for Sports Clubs",
  subheading:
    "Designed and made in our own factory. We use sublimation printing, matched to Pantone. Kits are built to last. We keep to the timeline we give you. You also get a free mockup and a free online club shop for your club.",
  callout: "Clubs: ask us about a free mockup and a free online club shop for your club.",
  statement:
    "From fabric selection to garment construction, we oversee every detail. As one of the few UK sports apparel brands with its own manufacturing facility, we deliver reliability that sets new industry standards.",
  cards: [
    {
      label: "DEVELOP",
      sublabel: "Own-Factory Production",
      image: "/images/production-card.jpg",
      href: "/services/production",
    },
    {
      label: "DESIGN",
      sublabel: "Bespoke Club Teamwear",
      image: "/images/bespoke-design-card.png",
      href: "/services/bespoke-design",
    },
    {
      label: "INNOVATE",
      sublabel: "Specialist Fabric Tech",
      image: "/images/innovation-card.png",
      href: "/services/innovation",
    },
    {
      label: "SUBLIMATE",
      sublabel: "Pantone-Matched Kits",
      image: "/images/ogp-jersey-wall.jpg",
      href: "/experience",
    },
  ],
};

export const MARQUEE_IMAGES = [
  {
    src: "/images/tracksuit-white.png",
    alt: "All-white bespoke athletic tracksuit",
    label: "Trackwear",
  },
  {
    src: "/images/ogp-jersey-wall.jpg",
    alt: "Yellow and black commemorative football jersey with embroidered crest",
    label: "Matchday Kits",
  },
  {
    src: "/images/hero-tennis-sunset.jpg",
    alt: "Technical polo shirt worn on court at sunset",
    label: "Club Polos",
  },
  {
    src: "/images/ogp-crest-closeup.jpg",
    alt: "Close-up of embroidered 150th anniversary club crest",
    label: "Crest Detail",
  },
  {
    src: "/images/navy-kit-standing.png",
    alt: "Navy blue women's sports kit with gold trim",
    label: "Team Uniforms",
  },
];

export const WHAT_WE_DO = [
  {
    slug: "bespoke-design",
    title: "Bespoke Design",
    description:
      "Custom-engineered teamwear built from the ground up. We combine tailored ergonomics, specialized technical fabrics, and bespoke artwork to give your brand a true competitive edge.",
    image: "/images/bespoke-design-card.png",
    alt: "Woman wearing navy blue and yellow bespoke sports jersey and shorts",
    href: "/services/bespoke-design",
  },
  {
    slug: "production",
    title: "Production",
    description:
      "Precision manufacturing scaled for reliability. From Pantone-matched sublimation to reinforced construction, we deliver commercial grade sportswear on tight, dependable timelines.",
    image: "/images/production-card.jpg",
    alt: "Close-up of precision embroidered and sublimated yellow-orange fabric",
    href: "/services/production",
  },
  {
    slug: "innovation",
    title: "Innovation",
    description:
      "Next generation fabric mechanics engineered for peak performance. We integrate moisture mapping knits, ultra light stretch composites, and low profile seam bonding for unrestricted athletic movement.",
    image: "/images/innovation-card.png",
    alt: "Athlete wearing technical white quarter-zip training jacket",
    href: "/services/innovation",
  },
];

export const FABRIC_PRINCIPLES = [
  {
    title: "Appropriateness",
    description: "Each sport requires specific fabric properties for optimal performance.",
  },
  {
    title: "Quality",
    description: "Our breathable, easy-care fabrics are built to last.",
  },
  {
    title: "Comfort",
    description: "Athletes need gear that feels great year-round and supports performance at all levels.",
  },
  {
    title: "Presentation",
    description: "We deliver consistent, durable results that create a unified team look and strengthen group identity.",
  },
];

export const FABRICS_LIST = [
  {
    id: "active-flex",
    name: "Active-Flex",
    category: "Performance Knit",
    description:
      "Active-Flex delivers cotton-like comfort with nylon's durability, ensuring colourfast performance and shape retention through repeated wear and washing.",
    details:
      "This engineered woven fabric combines breathability with superior moisture absorption. Designed for durability in extreme conditions, Active-Flex's quick-drying properties keep athletes comfortable throughout their active day.",
    image: "/images/fab-active-flex.jpg",
  },
  {
    id: "arctic-fleece",
    name: "Arctic Fleece",
    category: "Fleece & Warmth",
    description:
      "Arctic Fleece sets the standard for luxury in polar fleece. With multiple weight options for year-round comfort and anti-pill technology for extended wear, it's softness that lasts.",
    image: "/images/fab-arctic-fleece.jpg",
  },
  {
    id: "microfibre",
    name: "Microfibre",
    category: "Weather Protection",
    description:
      "Microfibre offers a practical, budget-friendly solution for athletic apparel. This lightweight fabric is suitable for track jackets, pants, and sports shorts.",
    image: "/images/fab-microfibre.jpg",
  },
  {
    id: "nordic-fleece",
    name: "Nordic Fleece",
    category: "Fleece & Warmth",
    description:
      "Nordic Fleece delivers superior warmth and weather defence. Wind-resistant and water-repellent, this high-density fabric features advanced anti-pilling technology for lasting durability in zip jackets and hoodies.",
    image: "/images/fab-nordic-fleece.jpg",
  },
  {
    id: "active-mesh",
    name: "Active Mesh",
    category: "Performance Knit",
    description:
      "Active Mesh combines performance and comfort. Its dual-layer technology wicks moisture from the skin and distributes it across the fabric for rapid drying, making it ideal for school sports and casual wear.",
    details:
      "This polyester-cotton blend features a colourfast polyester exterior with a soft cotton interior, delivering durability and comfort in one fabric.",
    image: "/images/fab-active-mesh.jpg",
  },
  {
    id: "barricade-lite",
    name: "Barricade Lite",
    category: "Performance Knit",
    description:
      "Barricade Lite delivers peak performance for high-intensity athletics where mobility is crucial. This premium sublimation-ready fabric has become the preferred choice across soccer, basketball, netball, and athletics communities.",
    image: "/images/fab-barricade-lite.jpg",
  },
  {
    id: "micropro-lite",
    name: "MicroPro Lite",
    category: "Weather Protection",
    description:
      "MicroPro Lite combines protection with lightweight flexibility. Its Teflon coating features advanced water-repellent, wind-resistant, and stain-resistant technology. This 4-way stretch fabric excels in warm climates, making it ideal for school uniforms and casual sportswear.",
    image: "/images/fab-micropro-lite.jpg",
  },
  {
    id: "pro-flex",
    name: "Pro Flex",
    category: "Weather Protection",
    description:
      "Pro Flex shields you from the elements with its 100% waterproof, wind-resistant construction. This lightweight fabric is perfect for sideline wear, featuring reinforced seams and breathable comfort, keeping coaches, staff, and supporters protected in any weather.",
    image: "/images/fab-pro-flex.jpg",
  },
  {
    id: "active-sub-ultradry",
    name: "Active Sub UltraDry",
    category: "Performance Knit",
    description:
      "Active Sub UltraDry with Polygiene sets the standard for polyester sportswear, delivering unmatched comfort and performance.",
    details:
      "This ultra-lightweight fabric efficiently wicks moisture from the skin, ensuring quick-drying comfort throughout wear. Enhanced with Polygiene technology - a silver salt treatment that prevents odour-causing bacteria - garments stay fresher longer.",
    image: "/images/fab-ultra-dry.jpg",
  },
  {
    id: "lycra",
    name: "Lycra",
    category: "Eco & Stretch",
    description:
      "Lycra delivers superior stretch and recovery, perfectly suited for compression wear, fitted tops, and precision stretch panels in technical garments. This durable fabric is available in seasonal weights and combines flexibility with comfort across diverse sportswear applications.",
    image: "/images/fab-lycra.jpg",
  },
  {
    id: "nano-fuse",
    name: "Nano-Fuse",
    category: "Eco & Stretch",
    description:
      "Nano-Fuse merges style with performance through innovative bamboo charcoal fibre technology. This premium knitted fabric delivers exceptional moisture absorption and offers natural antibacterial and hypoallergenic properties.",
    details:
      "Sourced from bamboo - one of nature's most sustainable resources - this eco-friendly material absorbs five times more carbon dioxide and generates 35% more oxygen than equivalent trees.",
    image: "/images/fab-nano-fuse.jpg",
  },
  {
    id: "tropical-fleece",
    name: "Tropical Fleece",
    category: "Fleece & Warmth",
    description:
      "Tropical Fleece leads our collection with superior durability. This premium polyester-cotton blend features a brushed interior for warmth and a water-resistant exterior—perfect for children's activewear. Built tough, it keeps kids warm while fighting moisture.",
    image: "/images/fab-tropical-fleece.jpg",
  },
];

export const HOME_TESTIMONIALS = [
  {
    quote:
      "The delivery time is fast, the customer service is exceptional and the price is low compared to a lot of companies, especially considering the quality. Great company and I will continue to be a customer!",
    author: "Elliot Skinner",
  },
  {
    quote:
      "Have to say I was very impressed with the ordering process and received the shirt very quickly..Great quality and fits well ...it's definitely a leisure shirt you can wear without having to be a golfer !...",
    author: "Robert Hughes",
  },
  {
    quote:
      "Top quality. Materials are brilliant. Designs are great. I wear a lot of the stuff outside of golf, especially the hoodies. Now my go to for golf and leisure gear.",
    author: "Dave Carter",
  },
];

export const PRODUCTION_TESTIMONIALS = [
  {
    quote: "Every detail was thoughtfully executed. We're thrilled with the outcome.",
    author: "OGP",
  },
  {
    quote:
      "Communication was top-notch and the final outcome was even better than we imagined. A great experience all around.",
    author: "Australia Commonwealth Team",
  },
  {
    quote:
      "Their attention to detail and commitment to quality truly stood out. We've already recommended them to others.",
    author: "OGP",
  },
];

export const CASE_STUDIES = [
  {
    id: "widnes-town-fc",
    title: "Widnes Town FC — Official Teamwear Partner",
    subtitle: "Full Club Kit & Online Club Shop",
    summary:
      "Official teamwear partnership delivering bespoke Pantone-matched matchday kits, training wear, and a dedicated online club shop for players and supporters.",
    image: "/images/exp-widnes.jpg",
    highlights: [
      "Custom Pantone-matched sublimation",
      "Full matchday & training range",
      "Dedicated online club shop",
    ],
  },
  {
    id: "ogp-wolves",
    title: "OGP - Wolves",
    subtitle: "150th Anniversary Tribute Shirt",
    summary:
      "A limited-edition 150th anniversary tribute shirt for Old Gold Pack, the Wolves supporters’ group behind the fan displays at Molineux. Designed by fans, made by us, with 60% of net proceeds going to Compton Care.",
    image: "/images/bespoke-steps-jersey.jpg",
    highlights: [
      "150th Anniversary commemorative crest",
      "Designed by fans, manufactured by IPSPORTS",
      "60% of net proceeds supporting Compton Care",
    ],
  },
];
