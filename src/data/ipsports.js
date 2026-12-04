export const SITE_INFO = {
  name: "IPSPORTS",
  tagline: "Athletic Apparel, Redefined.",
  email: "sales@ipsports.uk",
  phone: "+44 7595 694893",
  phoneHref: "tel:+447595694893",
  whatsappHref: "https://wa.me/447595694893",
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
      { label: "Sustainability", href: "/services/sustainability" },
      { label: "Innovation", href: "/services/innovation" },
    ],
  },
  { label: "Fabrics", href: "/fabrics" },
  { label: "Catalog", href: "/catalog" },
  { label: "Shop", href: "/shop" },
  { label: "Experience", href: "/experience" },
];

export const SHOP_PRODUCTS = [
  {
    id: "subs-bench-bull",
    slug: "subs-bench-bull-bobble-hat",
    name: "Subs Bench Bull Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Charcoal, Orange & Teal Stripes",
    description:
      "100% pure new wool bobble hat knitted for cold matchday touchlines. Features a charcoal crown with vibrant orange and teal stripes and ribbed turn-up cuff.",
    image: "/images/shop/hat-bull.jpg",
  },
  {
    id: "subs-bench-bell",
    slug: "subs-bench-bell-bobble-hat",
    name: "Subs Bench Bell Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Light Blue & Burgundy Cuff",
    description:
      "100% pure new wool bobble hat in light blue with a deep burgundy turn-up cuff and matching pom-pom. UK stock ready for immediate dispatch.",
    image: "/images/shop/hat-bell.jpg",
  },
  {
    id: "subs-bench-silva",
    slug: "subs-bench-silva-bobble-hat",
    name: "Subs Bench Silva Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Light Blue & Pink Stripes",
    description:
      "100% pure new wool bobble hat pairing light blue knit with crisp pink contrast stripes and a cosy ribbed cuff for winter pitchside wear.",
    image: "/images/shop/hat-silva.jpg",
  },
  {
    id: "subs-bench-wright",
    slug: "subs-bench-wright-bobble-hat",
    name: "Subs Bench Wright Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Orange Cable Knit & Black Cuff",
    description:
      "100% pure new wool heavy cable-knit bobble hat in bold orange with a contrast black cuff. Built for warmth and durability on cold touchlines.",
    image: "/images/shop/hat-wright.jpg",
  },
  {
    id: "subs-bench-1999",
    slug: "subs-bench-1999-bobble-hat",
    name: "Subs Bench 1999 Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Navy, Yellow & Teal Stripes",
    description:
      "100% pure new wool retro-inspired bobble hat in navy, yellow, and teal stripes. Held in UK stock for fast club and individual delivery.",
    image: "/images/shop/hat-1999.jpg",
  },
  {
    id: "subs-bench-hibbitt",
    slug: "subs-bench-hibbitt-bobble-hat",
    name: "Subs Bench Hibbitt Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Orange & Black Pattern",
    description:
      "100% pure new wool patterned bobble hat in classic orange and black. Soft ribbed fit engineered for cold matchdays and training sessions.",
    image: "/images/shop/hat-hibbitt.jpg",
  },
  {
    id: "subs-bench-mercer",
    slug: "subs-bench-mercer-bobble-hat",
    name: "Subs Bench Mercer Bobble Hat",
    price: "£25.00",
    priceNumber: 25,
    style: "Black & Red Stripes",
    description:
      "100% pure new wool bobble hat featuring a black knit base with bold red stripes and a structured turn-up cuff.",
    image: "/images/shop/hat-mercer.jpg",
  },
];

export const CATALOG_BROCHURES = [
  {
    id: "core-kit",
    title: "Core Kit Brochure 2027",
    shortTitle: "Core Kit 2027",
    category: "All-Sport Range",
    description:
      "Complete custom sublimated matchday kits, trainingwear, bench coats, and club shop ranges.",
    file: "/catalogs/ipsports-core-kit-brochure-2027.pdf",
    fileName: "ipsports-core-kit-brochure-2027.pdf",
    sourceUrl: "https://www.ipsports.uk/s/ipsports-range-brochure.pdf",
  },
  {
    id: "rugby",
    title: "Rugby Brochure 2027",
    shortTitle: "Rugby 2027",
    category: "Rugby Union & League",
    description:
      "Reinforced pro-fit rugby jerseys, contact tops, shorts, and touchline outerwear.",
    file: "/catalogs/ipsports-rugby-brochure-2027.pdf",
    fileName: "ipsports-rugby-brochure-2027.pdf",
    sourceUrl: "https://www.ipsports.uk/s/ipsports-rugby-brochure-2027.pdf",
  },
  {
    id: "cricket",
    title: "Cricket Brochure 2027",
    shortTitle: "Cricket 2027",
    category: "Club & Academy Cricket",
    description:
      "Breathable match whites, coloured T20 kits, sweaters, and training apparel.",
    file: "/catalogs/ipsports-cricket-brochure-2027.pdf",
    fileName: "ipsports-cricket-brochure-2027.pdf",
    sourceUrl: "https://www.ipsports.uk/s/ipsports-cricket-brochure-2027.pdf",
  },
  {
    id: "hockey",
    title: "Hockey Brochure 2027",
    shortTitle: "Hockey 2027",
    category: "Field & Club Hockey",
    description:
      "Lightweight sublimated shirts, skorts, shorts, socks, and warm-up layers.",
    file: "/catalogs/ipsports-hockey-brochure-2027.pdf",
    fileName: "ipsports-hockey-brochure-2027.pdf",
    sourceUrl: "https://www.ipsports.uk/s/ipsports-hockey-brochure-2027.pdf",
  },
];

export const HERO_DATA = {
  wordmark: "IPSPORTS",
  heading: "Bespoke Technical Teamwear for Sports Clubs",
  subheading:
    "Designed and made in our own factory. We use sublimation printing, matched to Pantone. Kits are built to last. We keep to the timeline we give you. You also get a free mockup and a free online club shop for your club.",
  callout: "Clubs: ask us about a free mockup and a free online club shop for your club.",
  statement:
    "From fabric selection to garment construction, we oversee every detail. As one of the few UK sports apparel brands with its own manufacturing facility, we deliver reliability that sets new industry standards.",
  video: "/videos/hero.webm",
  videoPoster: "/images/hero-tennis-sunset.jpg",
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
    slug: "widnes-town-fc-official-teamwear-partner",
    id: "widnes-town-fc",
    title: "Widnes Town FC — Official Teamwear Partner",
    shortTitle: "Widnes Town FC",
    subtitle: "Official Teamwear Partner · November 2026",
    intro:
      "IPSPORTS was announced as Widnes Town FC’s official teamwear partner in November 2026.",
    sectionHeading: "The partnership started with the club's bench coats.",
    summary:
      "They are long hooded coats with a sherpa lining. Each coat has the club crest embroidered on it. It also has an IP Sports zip puller and cuffs you can adjust. They were made for cold matchdays on the touchline. IPSPORTS also sponsored the club's first home game at the Warrington Rylands ground. IPSPORTS and Subsbench Group are jointly sponsoring the club’s subs jackets this season.",
    image: "/images/exp-widnes.jpg",
    heroImage: "/images/widnes-bench-coat.jpg",
    gallery: [
      { src: "/images/widnes-bench-coat.jpg", alt: "Black Widnes Town FC bench coats with embroidered club logo" },
      { src: "/images/widnes-coat-1.jpg", alt: "Widnes Town FC bench coat detail" },
      { src: "/images/widnes-coat-2.jpg", alt: "Widnes Town FC touchline coat" },
      { src: "/images/widnes-coat-3.jpg", alt: "Widnes Town FC embroidered crest & zip puller" },
    ],
    highlights: [
      "Long hooded bench coats with sherpa lining",
      "Embroidered club crest & custom IPSPORTS zip puller",
      "Joint sponsorship with Subsbench Group",
    ],
  },
  {
    slug: "the-wolves-report",
    id: "the-wolves-report",
    title: "The Wolves Report",
    shortTitle: "The Wolves Report",
    subtitle: "Content Creators Cup 2026 · Wolves Foundation",
    intro:
      "IPSPORTS made the shirts for The Wolves Report at the Content Creators Cup 2026, a charity football event in aid of Wolves Foundation.",
    sectionHeading: "New shirts for the defending champions.",
    summary:
      "The Wolves Report is a Wolves fan podcast hosted by Ryan Leister, who also manages the team. Going into the 2026 Content Creators Cup as defending champions, the team wanted a shirt of their own for the day, with their sponsors on it. We produced a white shirt with a black polo collar and old gold trim, the podcast's badge on the chest and IPSPORTS alongside it. Edwards & Co sit across the front, with ACT Solutions on the back above the squad numbers, and They Wore The Shirt and newhomes on the sleeves. Seven creator teams took part at Compton Training Ground on 26 September 2026, raising money for Wolves Foundation. The Wolves Report won the cup again, making it two years in a row.",
    image: "/images/wolves-team.jpg",
    heroImage: "/images/wolves-team.jpg",
    gallery: [
      { src: "/images/wolves-shirt-front.jpg", alt: "The Wolves Report shirt front with Edwards & Co sponsor" },
      { src: "/images/wolves-shirt-back.jpg", alt: "The Wolves Report shirt back with ACT Solutions & squad numbers" },
      { src: "/images/wolves-shirt-sleeves.jpg", alt: "The Wolves Report sleeve sponsor detail" },
      { src: "/images/wolves-unpacking.jpg", alt: "Unpacking The Wolves Report matchday shirts" },
    ],
    highlights: [
      "White shirt with black polo collar & old gold trim",
      "Full front, back, and sleeve sponsor sublimation",
      "Back-to-back Content Creators Cup champions for Wolves Foundation",
    ],
  },
  {
    slug: "ogp-wolves",
    id: "ogp-wolves",
    title: "OGP - Wolves",
    shortTitle: "OGP Wolves",
    subtitle: "150th Anniversary Tribute Shirt · Compton Care",
    intro:
      "A limited-edition 150th anniversary tribute shirt for Old Gold Pack, the Wolves supporters’ group behind the fan displays at Molineux. Designed by fans, made by us, with 60% of net proceeds going to Compton Care.",
    sectionHeading:
      "We turned a fan-led idea into a finished shirt worthy of the club’s 150th year: classic in spirit, modern in fit.",
    summary:
      "Old Gold Pack came to us with a clear vision and a lot of heart. We worked with them from first sketches through sampling to production, developing a tonal old gold stripe, contrast black collar and cuffs, and an embroidered anniversary crest carrying the city’s motto. The result is a retro football fit with premium finishing throughout, produced as a limited run and sold through OGP’s own shop to raise money for a local charity and fund future displays at Molineux.",
    image: "/images/bespoke-steps-jersey.jpg",
    heroImage: "/images/bespoke-steps-jersey.jpg",
    gallery: [
      { src: "/images/ogp-jersey-wall.jpg", alt: "OGP Wolves commemorative shirt on memorabilia wall" },
      { src: "/images/ogp-crest-closeup.jpg", alt: "Embroidered 150th anniversary crest" },
      { src: "/images/ogp-detail.jpg", alt: "OGP Wolves collar and fabric detail" },
      { src: "/images/enquire-jacket.jpg", alt: "Old gold and black bespoke sportswear" },
    ],
    quotes: [
      {
        quote:
          "From the first conversation through to the finished product, working with IPSports was a genuinely smooth and professional experience.",
        author: "Ryan Leister - OGP",
      },
      {
        quote:
          "They took our design specifications and delivered football shirts that matched them exactly, no compromises, no surprises, just precise execution.",
        author: "Ryan Leister - OGP",
      },
      {
        quote:
          "The quality of the end product is outstanding. The shirts look and feel premium, with excellent attention to detail throughout.",
        author: "Ryan Leister - OGP",
      },
    ],
    highlights: [
      "Tonal old gold stripe & contrast black collar and cuffs",
      "Embroidered 150th anniversary crest",
      "60% of net proceeds supporting Compton Care",
    ],
  },
];
