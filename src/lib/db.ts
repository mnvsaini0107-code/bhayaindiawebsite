import fs from "fs";
import path from "path";

export * from "./types";
export * from "./site-config";
import {
  defaultMediaAssets,
  defaultServices,
  defaultTeam,
  defaultBlogs,
  defaultGlobalSeoSettings,
  defaultPageSeoRecords,
  defaultActivityLogs,
} from "./cms-defaults";
import type {
  Product,
  Category,
  Enquiry,
  Order,
  Testimonial,
  FAQ,
  GalleryItem,
  ExtendedSiteSettings,
  PageContent,
  CustomerUser,
  CustomerAddress,
  MediaAsset,
  ServiceItem,
  TeamMember,

  BlogPost,
  GlobalSeoSettings,
  PageSeoRecord,
  RedirectRule,
  ActivityLogItem,
  Coupon,
  CouponRedemption,
  CouponComputedStatus,
} from "./types";

export interface DatabaseSchema {
  products: Product[];
  categories: Category[];
  enquiries: Enquiry[];
  orders: Order[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  gallery: GalleryItem[];
  settings: ExtendedSiteSettings;
  content: PageContent;
  users?: CustomerUser[];
  media?: MediaAsset[];
  services?: ServiceItem[];
  team?: TeamMember[];
  blogs?: BlogPost[];
  seoSettings?: GlobalSeoSettings;
  seoPages?: Record<string, PageSeoRecord>;
  redirects?: RedirectRule[];
  activityLogs?: ActivityLogItem[];
  coupons?: Coupon[];
  couponRedemptions?: CouponRedemption[];
}

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");


// Default initial data
const initialData: DatabaseSchema = {
  users: [],
  settings: {
    businessName: "BHAYA INDIA",
    tagline: "जहाँ भाया, वहाँ भरोसा",
    phone: "+91 87266 90926",
    whatsapp: "918726690926",
    email: "hello@bhayaindia.com",
    address: "BHAYA INDIA — Business & E-commerce Desk, India",
    businessHours: "Monday – Saturday: 9:30 AM – 7:00 PM IST",
    socialLinks: {
      instagram: "https://instagram.com/bhayaindia",
      facebook: "https://facebook.com/bhayaindia",
      youtube: "https://youtube.com/@bhayaindia",
      linkedin: "https://linkedin.com/company/bhayaindia",
    },
    mapsEmbedUrl: "",
  },
  content: {
    hero: {
      eyebrow: "BHAYA INDIA • जहाँ भाया, वहाँ भरोसा",
      headline: "Quality Products. Honest Business.",
      subheadline:
        "BHAYA INDIA is an Indian business and e-commerce platform connecting customers, regional merchants, and verified manufacturers with genuine trust.",
      ctaPrimaryText: "Explore Products",
      ctaSecondaryText: "Wholesale & B2B",
    },
    brandStory: {
      eyebrow: "OUR STORY",
      headline: "Local to Online • Local to India",
      paragraph1:
        "BHAYA INDIA एक भारतीय Business & E-commerce Platform है, जिसका उद्देश्य ग्राहकों, स्थानीय व्यवसायों और manufacturers को एक भरोसेमंद digital platform से जोड़ना है।",
      paragraph2:
        "Built on the foundational promise of 'जहाँ भाया, वहाँ भरोसा', we provide an authentic e-commerce and business ecosystem honoring quality products and reliable customer relationships.",
      stats: [
        { label: "Our Foundation", value: "भरोसा" },
        { label: "Vision", value: "Local to India" },
        { label: "Sourcing", value: "Authentic" },
        { label: "Platform", value: "B2B & Retail" },
      ],
    },
    whyBhaya: {
      eyebrow: "WHY CHOOSE BHAYA INDIA",
      headline: "Built on Values That Stand the Test of Time",
      pillars: [
        {
          title: "Authentic Sourcing",
          desc: "Products selected directly from trusted makers, artisans, and manufacturers.",
          icon: "shield",
        },
        {
          title: "Honest & Transparent Value",
          desc: "Straightforward communication and honest value that honors both makers and customers.",
          icon: "tag",
        },
        {
          title: "Curated Range",
          desc: "Explore quality textiles, fine stationery, bespoke hampers, and daily essentials.",
          icon: "layers",
        },
        {
          title: "Dedicated Support",
          desc: "Personalized assistance for corporate orders, custom requirements, and quick dispatches.",
          icon: "headset",
        },
      ],
    },
    sellerCta: {
      headline: "क्या आप दुकानदार या manufacturer हैं?",
      body: "भविष्य के BHAYA INDIA Marketplace से जुड़ने के लिए अपना interest दर्ज करें।",
      ctaText: "Become a Seller",
    },
    bhaya2: {
      headline: "BHAYA INDIA 2.0",
      subheadline: "एक प्लेटफॉर्म — हजारों दुकानें — एक भरोसा",
      body: "Our future ecosystem connecting customers, local shopkeepers, manufacturers, and logistics under one trusted umbrella.",
    },
  },
  categories: [
    {
      id: "cat-puja",
      name: "Puja Samagri",
      nameHi: "पूजा सामग्री",
      slug: "puja-samagri",
      description: "Pure and authentic puja samagri, brassware, diya lamps, camphor, dhoop, and sacred ritual offerings.",
      descriptionHi: "शुद्ध एवं प्रामाणिक पूजा सामग्री, पीतल के दीये, धूप, हवन सामग्री और पारंपरिक पूजा अनुष्ठान सामग्री।",
      image: "/assets/products/puja-kalash-and-thali-ensemble.jpg",
      productCount: 45,
      subcategories: ["Brassware & Diyas", "Dhoop & Agarbatti", "Havan Samagri", "Pooja Aasan & Cloth"],
      subcategoriesHi: ["पीतल के दीये व थाली", "धूप एवं अगरबत्ती", "हवन सामग्री", "पूजा आसन व वस्त्र"],
    },
    {
      id: "cat-fest-decor",
      name: "Festival Decoration",
      nameHi: "त्योहार सजावट",
      slug: "festival-decoration",
      description: "Traditional festival decor, decorative torans, bandhanwars, handcrafted festive hangings, and lights.",
      descriptionHi: "पारंपरिक त्योहार सजावट, तोरण, बंदनवार, हस्तशिल्प झालरें, शुभ-लाभ हैंगिंग्स और उत्सव सामग्री।",
      image: "/assets/products/large-flower-garland-grand-tiered-festive.jpg",
      productCount: 38,
      subcategories: ["Torans & Bandhanwars", "Festive Hangings", "Decorative Lights", "Rangoli & Accents"],
      subcategoriesHi: ["तोरण एवं बंदनवार", "उत्सव हैंगिंग्स", "सजावटी लाइट्स", "रंगोली व सजावट"],
    },
    {
      id: "cat-wedding",
      name: "Wedding & Marriage Items",
      nameHi: "विवाह एवं शादी सामग्री",
      slug: "wedding-marriage-items",
      description: "Essential marriage ritual items, bridal accessories, ornate wedding trunks, and gift boxes.",
      descriptionHi: "विवाह एवं शुभ वैवाहिक संस्कार सामग्री, शगुन लिफाफे, वर-वधू पूजन सामग्री और शादी के विशेष उपहार बक्से।",
      image: "/assets/products/traditional-vivah-soop-collection.jpg",
      productCount: 32,
      subcategories: ["Ritual Essentials", "Shagun & Gift Boxes", "Bridal Accessories", "Ceremonial Trunks"],
      subcategoriesHi: ["विवाह संस्कार सामग्री", "शगुन एवं उपहार बॉक्स", "विवाह परिधान व श्रृंगार", "वैवाहिक बक्से"],
    },
    {
      id: "cat-handicraft",
      name: "Handicraft",
      nameHi: "हस्तशिल्प",
      slug: "handicraft",
      description: "Authentic Indian handicrafts, brass artifacts, hand-carved woodwork, terracotta, and folk art.",
      descriptionHi: "प्रामाणिक भारतीय हस्तशिल्प, पीतल शिल्प, नक्काशीदार काष्ठ कला, टेराकोटा कलाकृतियां और क्षेत्रीय लोक शिल्प।",
      image: "/assets/products/handpainted-wooden-okhali.jpg",
      productCount: 54,
      subcategories: ["Brass & Metal Craft", "Wood Crafts", "Folk Art & Paintings", "Terracotta Art"],
      subcategoriesHi: ["पीतल एवं धातु शिल्प", "काष्ठ कला", "लोक कला एवं पेंटिंग्स", "टेराकोटा शिल्प"],
    },
    {
      id: "cat-home-decor",
      name: "Home Decoration",
      nameHi: "घर की सजावट",
      slug: "home-decoration",
      description: "Artisan homeware, wall decor, brass urns, decorative figurines, and aesthetic interior accents.",
      descriptionHi: "पारंपरिक एवं आधुनिक घर की सजावट, वॉल डेकोर, पीतल के शोपीस, लैंप्स और सुरुचिपूर्ण कलाकृतियां।",
      image: "/assets/products/auspicious-moti-kalash.jpg",
      productCount: 42,
      subcategories: ["Wall Hangings & Clocks", "Brass Showpieces", "Tabletop Decor", "Vases & Urns"],
      subcategoriesHi: ["दीवार सजावट व घड़ियां", "पीतल शोपीस", "टेबल सजावट", "फूलदान एवं पात्र"],
    },
    {
      id: "cat-gifts",
      name: "Gift Items",
      nameHi: "उपहार सामग्री",
      slug: "gift-items",
      description: "Curated gift items, festive hampers, corporate tokens, and customized bespoke presentation boxes.",
      descriptionHi: "विचारशील उपहार सामग्री, त्योहार उपहार हैम्पर्स, कॉर्पोरेट उपहार सेट, रिटर्न गिफ्ट्स और कस्टम उपहार।",
      image: "/assets/products/heart-rose-floral-frame.jpg",
      productCount: 49,
      subcategories: ["Festival Hampers", "Corporate Gifts", "Return Gifts", "Personalized Boxes"],
      subcategoriesHi: ["त्योहार हैम्पर्स", "कॉर्पोरेट उपहार", "रिटर्न गिफ्ट्स", "कस्टम बॉक्सेज"],
    },
    {
      id: "cat-household",
      name: "Household Products",
      nameHi: "घरेलू उत्पाद",
      slug: "household-products",
      description: "Everyday household essentials, kitchenware, copper bottles, storage organizers, and home utility.",
      descriptionHi: "दैनिक घरेलू उत्पाद, रसोई सामग्री, तांबे के बर्तन व बोतलें, स्टोरेज वस्तुएं और पारिवारिक दैनिक उपयोग की वस्तुएं।",
      image: "/assets/products/natural-bamboo-soop.jpg",
      productCount: 65,
      subcategories: ["Copper & Brass Utensils", "Storage & Utility", "Kitchen Essentials", "Home Textiles"],
      subcategoriesHi: ["तांबे व पीतल के बर्तन", "स्टोरेज एवं उपयोगिता", "रसोई उपयोगी वस्तुएं", "घरेलू वस्त्र"],
    },
    {
      id: "cat-other",
      name: "Other Categories",
      nameHi: "अन्य श्रेणियाँ",
      slug: "other-categories",
      description: "Textiles, fabrics, fine stationery, Agro produce, packaging materials, and general merchandise.",
      descriptionHi: "वस्त्र, स्टेशनरी, कृषि उत्पाद, पैकेजिंग सामग्री और हमारे 7 व्यावसायिक क्षेत्रों के विविध उत्पाद।",
      image: "/assets/bhaya-india-logo.png",
      productCount: 88,
      subcategories: ["Textiles & Fabrics", "Stationery & Office", "Agro Produce", "Commercial Packaging"],
      subcategoriesHi: ["वस्त्र एवं परिधान", "स्टेशनरी व कार्यालय", "कृषि उपज", "व्यावसायिक पैकेजिंग"],
    },
    {
      id: "cat-1",
      name: "Textiles & Fabrics",
      nameHi: "वस्त्र एवं परिधान",
      slug: "textiles-fabrics",
      description: "Handcrafted sarees, pure silks, heritage shawls, and premium tailored linens.",
      descriptionHi: "हस्तशिल्प साड़ियाँ, विशुद्ध सिल्क, विरासती शॉल एवं उत्कृष्ट भारतीय परिधान।",
      image: "/assets/placeholder-textiles.svg",
      productCount: 0,
      subcategories: ["Sarees", "Silk Dupattas", "Handloom Shawls", "Unstitched Suits"],
    },
    {
      id: "cat-2",
      name: "Stationery & Office",
      nameHi: "स्टेशनरी एवं कार्यालय सामग्री",
      slug: "stationery-office",
      description: "Fine leather journals, executive desk accessories, and corporate paper supplies.",
      descriptionHi: "उत्कृष्ट डायरी, कॉटन रैग पेपर, एक्ज़ीक्यूटिव पेन और कॉर्पोरेट स्टेशनरी।",
      image: "/assets/placeholder-stationery.svg",
      productCount: 0,
      subcategories: ["Notebooks", "Executive Pens", "Desk Organizers", "Paper Sets"],
    },
    {
      id: "cat-3",
      name: "Gift Hampers",
      nameHi: "उपहार हैम्पर्स",
      slug: "gift-hampers",
      description: "Bespoke curated gifting for festive celebrations, weddings, and corporate recognition.",
      descriptionHi: "उत्सव, विवाह और विशेष कॉर्पोरेट अवसरों के लिए विशेष क्यूरेटेड उपहार हैम्पर्स।",
      image: "/assets/placeholder-gift-hampers.svg",
      productCount: 0,
      subcategories: ["Corporate Gifts", "Festival Hampers", "Wedding Favours", "Custom Hampers"],
    },
    {
      id: "cat-4",
      name: "Home & Living",
      nameHi: "घर एवं गृह सज्जा",
      slug: "home-living",
      description: "Artisanal brassware, hand-carved accessories, and luxury home decor accents.",
      descriptionHi: "कलात्मक पीतल शिल्प, नक्काशीदार सजावट और सुरुचिपूर्ण गृह सज्जा सामग्री।",
      image: "/assets/products/auspicious-moti-kalash.jpg",
      productCount: 1,
      subcategories: ["Brass Decor", "Bedding", "Tableware", "Artisanal Accents"],
    },
    {
      id: "cat-5",
      name: "Wholesale & Bulk",
      nameHi: "थोक एवं संस्थागत आपूर्ति",
      slug: "wholesale-bulk",
      description: "Institutional supply, commercial fabrics, corporate supplies, and bulk packaging.",
      descriptionHi: "संस्थागत आपूर्ति, व्यावसायिक वस्त्र, थोक स्टेशनरी और व्यावसायिक पैकेजिंग।",
      image: "/assets/products/shubh-vivah-soop-okhali-set.jpg",
      productCount: 0,
      subcategories: ["Institutional Textiles", "Bulk Stationery", "Custom Merchandise"],
    },
  ],
  products: [
    {
      id: "prod-001",
      name: "Premium Banarasi Silk Saree",
      slug: "premium-banarasi-silk-saree",
      category: "Textiles & Fabrics",
      categorySlug: "textiles-fabrics",
      subcategory: "Sarees",
      tagline: "Heritage weave, contemporary grace",
      description:
        "Handwoven Banarasi silk saree crafted with genuine gold-tone zari embellishment along the borders and ornate pallu. Blends timeless Indian craftsmanship with modern refinement, ideal for weddings, family milestones, and auspicious celebrations.",
      images: ["/assets/placeholder-textiles.svg"],
      price: 3800,
      priceNote: "Per piece (Inclusive of Taxes)",
      specs: [
        { label: "Material", value: "Pure Katan Silk" },
        { label: "Length", value: "6.5 metres (with blouse)" },
        { label: "Blouse Piece", value: "Included (0.8m)" },
        { label: "Weave Technique", value: "Kadhwa Handloom" },
        { label: "Care Instructions", value: "Dry Clean Only" },
      ],
      features: [
        "Pure mulberry silk foundation",
        "Authentic Banarasi Kadhwa weave",
        "Rich zari borders and heavy ornamental pallu",
        "Silk Mark certified quality assurance",
      ],
      benefits: [
        "Inheritance-grade longevity and natural silk lustre",
        "Lightweight drape for effortless evening wear",
        "Includes matched unstitched blouse piece",
      ],
      isFeatured: true,
      isPublished: true,
      isNew: false,
      inStock: true,
      minOrder: 1,
      sku: "BI-TX-001",
      seoTitle: "Premium Banarasi Silk Saree — Bhaya India",
      seoDescription: "Authentic handwoven Banarasi pure silk saree with zari border. Pan-India delivery from Bhaya India.",
      createdAt: new Date().toISOString(),
    },
    {
      id: "prod-002",
      name: "Leather-Bound Executive Notebook",
      slug: "leather-bound-executive-notebook",
      category: "Stationery & Office",
      categorySlug: "stationery-office",
      subcategory: "Notebooks",
      tagline: "Write your legacy with intention",
      description:
        "Handcrafted top-grain leather journal with 200 pages of 90 GSM archival-grade ivory paper. Featuring lay-flat bookbinding, gilded edge accents, and a satin bookmark ribbon. Built for leaders, thinkers, and discerning professionals.",
      images: ["/assets/placeholder-stationery.svg"],
      price: 650,
      priceNote: "Per piece (Bulk rates available)",
      specs: [
        { label: "Cover Material", value: "Genuine Full-Grain Leather" },
        { label: "Paper", value: "90 GSM Fountain-pen friendly Ivory" },
        { label: "Page Count", value: "200 Ruled Pages" },
        { label: "Dimensions", value: "A5 (148 × 210 mm)" },
        { label: "Binding", value: "Hand-stitched Lay-flat" },
      ],
      features: [
        "Supple genuine leather finish that patinas with age",
        "Zero bleed-through on fountain pens and rollers",
        "Integrated dual bookmark ribbons",
        "Custom hot-foil gold monogramming available on bulk orders",
      ],
      benefits: [
        "Elevates executive workspace aesthetic",
        "Resistant to environmental humidity and yellowing",
        "Ideal corporate executive gift",
      ],
      isFeatured: true,
      isPublished: true,
      isNew: true,
      inStock: true,
      minOrder: 1,
      sku: "BI-ST-002",
      seoTitle: "Leather-Bound Executive Notebook — Bhaya India",
      seoDescription: "Fine genuine leather notebook with archival paper. Shop luxury office stationery at Bhaya India.",
      createdAt: new Date().toISOString(),
    },
    {
      id: "prod-003",
      name: "Royal Heritage Festival Hamper",
      slug: "royal-heritage-festival-hamper",
      category: "Gift Hampers",
      categorySlug: "gift-hampers",
      subcategory: "Festival Hampers",
      tagline: "Thoughtful gifting made effortless",
      description:
        "An opulent gift trunk handcrafted in wooden casing with gold-embossed faux leather trim. Includes artisanal saffron treats, stone-ground dry fruits, pure brass incense holder, hand-poured soy candle, and personalized greeting scroll.",
      images: ["/assets/bhaya-india-logo.png"],
      price: 2450,
      priceNote: "Per hamper (Minimum order for customization: 15)",
      specs: [
        { label: "Trunk Dimensions", value: "32 × 24 × 12 cm" },
        { label: "Trunk Material", value: "Textured Vegan Leather & Brass Clasps" },
        { label: "Shelf Life", value: "6 Months for Food Items" },
        { label: "Packaging", value: "Individual air-sealed containers" },
      ],
      features: [
        "Curated assortment of premium dry fruits and sweets",
        "Brass handcrafted artifact for lasting keepsake",
        "Custom foil-stamped corporate company ribbon option",
        "Express temperature-controlled shipping",
      ],
      benefits: [
        "Leaves an unforgettable impression on clients and family",
        "Zero plastic presentation with reusable storage trunk",
        "Complete gifting solution ready to present",
      ],
      isFeatured: true,
      isPublished: true,
      isNew: true,
      inStock: true,
      minOrder: 1,
      sku: "BI-GH-003",
      seoTitle: "Royal Heritage Festival Hamper — Bhaya India",
      seoDescription: "Luxury corporate and festive gifting hampers by Bhaya India. Nationwide delivery.",
      createdAt: new Date().toISOString(),
    },
    {
      id: "prod-004",
      name: "Handcrafted Brass Urli Bowl",
      slug: "handcrafted-brass-urli-bowl",
      category: "Home & Living",
      categorySlug: "home-living",
      subcategory: "Brass Decor",
      tagline: "Spiritual serenity in pure metal",
      description:
        "Traditional bell-metal brass urli bowl hand-beaten by hereditary artisans. Perfectly sized for floating flower petals, aromatic water, and tealights at the entrance of homes and luxury office receptions.",
      images: ["/assets/bhaya-india-logo.png"],
      price: 1850,
      priceNote: "Per piece",
      specs: [
        { label: "Metal", value: "Virgin Cast Brass (85% Copper, 15% Zinc)" },
        { label: "Diameter", value: "12 inches (30 cm)" },
        { label: "Weight", value: "2.1 kg" },
        { label: "Finish", value: "Traditional Antique Gold Polish" },
      ],
      features: [
        "Hand-carved floral edge filigree",
        "Heavy stable base prevents tipping",
        "Coated with natural tarnish-resistant lacquer",
      ],
      benefits: [
        "Invokes traditional Vastu positive energy",
        "Timeless decorative centerpiece for living and dining areas",
        "Durable heirloom piece",
      ],
      isFeatured: true,
      isPublished: true,
      isNew: false,
      inStock: true,
      minOrder: 1,
      sku: "BI-HL-004",
      seoTitle: "Handcrafted Brass Urli Bowl — Bhaya India Home",
      seoDescription: "Pure brass hand-carved urli bowl for floating flowers. Buy authentic home decor at Bhaya India.",
      createdAt: new Date().toISOString(),
    },
    {
      id: "prod-005",
      name: "Chanderi Silk Cotton Dupatta",
      slug: "chanderi-silk-cotton-dupatta",
      category: "Textiles & Fabrics",
      categorySlug: "textiles-fabrics",
      subcategory: "Silk Dupattas",
      tagline: "Breezy elegance woven with grace",
      description:
        "Lightweight authentic Chanderi fabric combining raw silk warp with fine combed cotton weft. Embellished with delicate hand-block gold motifs (boota) and sheer pallu detailing.",
      images: ["/assets/placeholder-textiles.svg"],
      price: 1250,
      priceNote: "Per piece",
      specs: [
        { label: "Composition", value: "70% Cotton, 30% Silk" },
        { label: "Length", value: "2.5 metres" },
        { label: "Width", value: "36 inches" },
        { label: "Care", value: "Gentle Hand Wash or Dry Clean" },
      ],
      features: [
        "Authentic Madhya Pradesh Chanderi cluster weave",
        "Zari tissue borders",
        "Subtle shimmer in natural daylight",
      ],
      benefits: [
        "Comfortable for all-day festive wear in warm climates",
        "Pairs seamlessly with ethnic kurtas and fusion outfits",
      ],
      isFeatured: false,
      isPublished: true,
      isNew: false,
      inStock: true,
      minOrder: 1,
      sku: "BI-TX-005",
      seoTitle: "Chanderi Silk Cotton Dupatta — Bhaya India",
      seoDescription: "Authentic handwoven Chanderi dupatta with gold boota motifs. Bhaya India textiles.",
      createdAt: new Date().toISOString(),
    },
    {
      id: "prod-006",
      name: "Institutional Bulk Uniform Fabric",
      slug: "institutional-bulk-uniform-fabric",
      category: "Wholesale & Bulk",
      categorySlug: "wholesale-bulk",
      subcategory: "Institutional Textiles",
      tagline: "Industrial durability meets comfort",
      description:
        "High-density poly-viscose and combed cotton blended textiles tailored for institutional uniforms, corporate workforce attire, and hospitality garments. Available in roll bolts of 50m to 500m.",
      images: ["/assets/placeholder-textiles.svg"],
      price: null, // Get Quote
      priceNote: "Custom Quotation based on Meterage",
      specs: [
        { label: "Blend", value: "65% Poly, 35% Viscose" },
        { label: "GSM", value: "210 GSM" },
        { label: "Bolt Width", value: "58 inches (147 cm)" },
        { label: "Colour Fastness", value: "Grade 4.5 Certified" },
      ],
      features: [
        "Wrinkle-resistant and sweat-wicking breathability",
        "Tested for 100+ commercial wash cycles",
        "Custom Pantone dyeing available for 500m+ orders",
      ],
      benefits: [
        "Standardized color matching across repeated batch orders",
        "Direct mill pricing ensures optimal margin for institutions",
      ],
      isFeatured: false,
      isPublished: true,
      isNew: false,
      inStock: true,
      minOrder: 50,
      sku: "BI-WB-006",
      seoTitle: "Institutional Bulk Uniform Fabric — Bhaya India Wholesale",
      seoDescription: "Commercial and institutional uniform textiles in bulk rolls. Request quotation from Bhaya India.",
      createdAt: new Date().toISOString(),
    },
  ],
  enquiries: [
    {
      id: "enq-101",
      name: "Rajesh Sharma",
      mobile: "+91 98200 12345",
      email: "rajesh@sharmatraders.in",
      productName: "Royal Heritage Festival Hamper",
      productId: "prod-003",
      quantity: 50,
      message: "Looking for 50 corporate Diwali gift hampers with custom company logo embossing. Need delivery in Mumbai by next month.",
      status: "In Progress",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: "enq-102",
      name: "Pooja Verma",
      mobile: "+91 97111 89012",
      email: "pooja.v@delhidesigns.org",
      productName: "Premium Banarasi Silk Saree",
      productId: "prod-001",
      quantity: 5,
      message: "Interested in sample swatches for bridal orders. Please confirm if red and emerald green colourways are available.",
      status: "New",
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    },
  ],
  orders: [
    {
      id: "ORD-9012",
      customerName: "Ananya Gupta",
      email: "ananya.g@gmail.com",
      phone: "+91 98101 22334",
      address: "Flat 402, Lotus Heights, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
      items: [
        {
          productId: "prod-002",
          name: "Leather-Bound Executive Notebook",
          price: 650,
          quantity: 2,
          image: "/assets/placeholder-stationery.svg",
        },
      ],
      totalAmount: 1300,
      paymentMethod: "UPI",
      paymentStatus: "Paid",
      orderStatus: "Processing",
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    },
  ],
  testimonials: [],
  faqs: [
    {
      id: "faq-1",
      question: "What is BHAYA INDIA?",
      questionHi: "BHAYA INDIA क्या है?",
      answer: "BHAYA INDIA is an Indian Business & E-commerce Platform connecting customers, local businesses, and manufacturers on a trusted digital platform.",
      answerHi: "BHAYA INDIA एक भारतीय Business & E-commerce Platform है, जिसका उद्देश्य ग्राहकों, स्थानीय व्यवसायों और manufacturers को एक भरोसेमंद digital platform से जोड़ना है।",
      category: "General",
      isPublished: true,
      sortOrder: 1,
    },
    {
      id: "faq-2",
      question: "How to purchase products?",
      questionHi: "Product कैसे खरीदें?",
      answer: "Browse our catalogue, select your desired quantity, and click 'Add to Bag' or 'Buy Now'. You can also enquire directly on WhatsApp for instant assistance.",
      answerHi: "हमारी वेबसाइट पर products browse करें, आवश्यक संख्या चुनें, और 'Add to Bag' या 'Buy Now' पर क्लिक करें। आप सीधे WhatsApp पर भी Enquiry कर सकते हैं।",
      category: "Product",
      isPublished: true,
      sortOrder: 2,
    },
    {
      id: "faq-3",
      question: "How to make a wholesale or bulk enquiry?",
      questionHi: "Wholesale enquiry कैसे करें?",
      answer: "Visit our dedicated Wholesale & B2B page and fill out the enquiry form with your product and quantity details, or connect with our team via WhatsApp.",
      answerHi: "हमारे Wholesale & B2B पेज पर जाकर enquiry form भरें या WhatsApp पर संपर्क करें। हमारी टीम आपकी आवश्यकतानुसार कोटेशन प्रदान करेगी।",
      category: "Service",
      isPublished: true,
      sortOrder: 3,
    },
    {
      id: "faq-4",
      question: "How to become a seller?",
      questionHi: "Seller कैसे बनें?",
      answer: "Shopkeepers and retailers can submit their interest on our 'Become a Seller' page for the upcoming BHAYA INDIA digital marketplace.",
      answerHi: "'Become a Seller' पेज पर जाकर अपना interest फॉर्म दर्ज करें। भविष्य के BHAYA INDIA Marketplace के लिए हमारी टीम आपसे संपर्क करेगी।",
      category: "General",
      isPublished: true,
      sortOrder: 4,
    },
    {
      id: "faq-5",
      question: "How can manufacturers partner with BHAYA INDIA?",
      questionHi: "Manufacturer कैसे जुड़ें?",
      answer: "Manufacturers can submit their product categories and factory details on our dedicated 'For Manufacturers' page to register interest for distribution.",
      answerHi: "'For Manufacturers' पेज पर जाकर अपने उत्पाद और उत्पादन क्षमता का विवरण दर्ज करें। हमारी मर्चेंट टीम आपसे संपर्क करेगी।",
      category: "General",
      isPublished: true,
      sortOrder: 5,
    },
    {
      id: "faq-6",
      question: "What payment methods are available?",
      questionHi: "Payment कैसे करें?",
      answer: "We support UPI, Debit & Credit Cards, Net Banking, and Order Confirmation with verification upon delivery.",
      answerHi: "हम UPI, डेबिट/क्रेडिट कार्ड, नेट बैंकिंग और डिलीवरी सत्यापन के साथ आर्डर स्वीकार करते हैं।",
      category: "Payment",
      isPublished: true,
      sortOrder: 6,
    },
    {
      id: "faq-7",
      question: "How to track an order?",
      questionHi: "Order कैसे track करें?",
      answer: "You can track your order status anytime in the 'My Account' section using your registered mobile number or Order ID.",
      answerHi: "'My Account' सेक्शन में जाकर अपने रजिस्टर्ड मोबाइल नंबर या Order ID के माध्यम से अपने आर्डर का status देख सकते हैं।",
      category: "Delivery",
      isPublished: true,
      sortOrder: 7,
    },
  ],
  gallery: [],
};

function ensureDb(): DatabaseSchema {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const fullInitial: DatabaseSchema = {
      ...initialData,
      media: defaultMediaAssets,
      services: defaultServices,
      team: defaultTeam,
      blogs: defaultBlogs,
      seoSettings: defaultGlobalSeoSettings,
      seoPages: defaultPageSeoRecords,
      redirects: [],
      activityLogs: defaultActivityLogs,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(fullInitial, null, 2), "utf-8");
    return fullInitial;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed: DatabaseSchema = JSON.parse(raw);
    let mutated = false;

    if (!parsed.media || parsed.media.length === 0) {
      parsed.media = defaultMediaAssets;
      mutated = true;
    }
    if (!parsed.services || parsed.services.length === 0) {
      parsed.services = defaultServices;
      mutated = true;
    }
    if (!parsed.team || parsed.team.length === 0) {
      parsed.team = defaultTeam;
      mutated = true;
    }
    if (!parsed.blogs || parsed.blogs.length === 0) {
      parsed.blogs = defaultBlogs;
      mutated = true;
    }
    if (!parsed.seoSettings) {
      parsed.seoSettings = defaultGlobalSeoSettings;
      mutated = true;
    }
    if (!parsed.seoPages || Object.keys(parsed.seoPages).length === 0) {
      parsed.seoPages = { ...defaultPageSeoRecords };
      mutated = true;
    } else {
      for (const [key, rec] of Object.entries(defaultPageSeoRecords)) {
        if (!parsed.seoPages[key]) {
          parsed.seoPages[key] = rec;
          mutated = true;
        }
      }
    }
    if (!parsed.redirects) {
      parsed.redirects = [];
      mutated = true;
    }
    if (!parsed.coupons) {
      parsed.coupons = [];
      mutated = true;
    }
    if (!parsed.couponRedemptions) {
      parsed.couponRedemptions = [];
      mutated = true;
    }
    if (!parsed.activityLogs || parsed.activityLogs.length === 0) {
      parsed.activityLogs = defaultActivityLogs;
      mutated = true;
    }

    if (mutated) {
      try {
        const tmpFile = `${DB_FILE}.tmp`;
        fs.writeFileSync(tmpFile, JSON.stringify(parsed, null, 2), "utf-8");
        fs.renameSync(tmpFile, DB_FILE);
      } catch (writeErr) {
        console.error("Failed to write populated schema to db.json:", writeErr);
      }
    }

    return parsed;
  } catch (err) {
    console.error("Error reading db.json, falling back to initialData:", err);
    return {
      ...initialData,
      media: defaultMediaAssets,
      services: defaultServices,
      team: defaultTeam,
      blogs: defaultBlogs,
      seoSettings: defaultGlobalSeoSettings,
      seoPages: defaultPageSeoRecords,
      redirects: [],
      activityLogs: defaultActivityLogs,
    };
  }
}

function writeDb(data: DatabaseSchema) {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpFile, DB_FILE);
}

// ------------------- PRODUCTS -------------------
export function getProducts(): Product[] {
  const db = ensureDb();
  return db.products || [];
}

export function getProductBySlug(slug: string): Product | undefined {
  const db = ensureDb();
  return db.products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  const db = ensureDb();
  return db.products.find((p) => p.id === id);
}

export function createProduct(productData: Omit<Product, "id" | "createdAt">): Product {
  const db = ensureDb();
  const newProduct: Product = {
    ...productData,
    id: `prod-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  db.products.unshift(newProduct);
  // Update category count
  const cat = db.categories.find((c) => c.slug === newProduct.categorySlug);
  if (cat) cat.productCount = (cat.productCount || 0) + 1;
  writeDb(db);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const db = ensureDb();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  db.products[index] = { ...db.products[index], ...updates };
  writeDb(db);
  return db.products[index];
}

export function deleteProduct(id: string): boolean {
  const db = ensureDb();
  const product = db.products.find((p) => p.id === id);
  if (!product) return false;
  db.products = db.products.filter((p) => p.id !== id);
  const cat = db.categories.find((c) => c.slug === product.categorySlug);
  if (cat && cat.productCount > 0) cat.productCount -= 1;
  writeDb(db);
  return true;
}

export function isProductPubliclyVisible(p: Product): boolean {
  if (p.isPublished === false) return false;
  const s = (p.status || "").toLowerCase();
  if (s === "draft" || s === "archived" || s === "unpublished" || s === "needs_review") {
    return false;
  }
  const rs = (p.reviewStatus || "").toLowerCase();
  if (rs === "needs review" || rs === "unpublished") {
    return false;
  }
  return true;
}

// ------------------- CATEGORIES -------------------
export function getCategories(): Category[] {
  const db = ensureDb();
  const publishedProducts = (db.products || []).filter(isProductPubliclyVisible);
  return (db.categories || []).map((cat) => ({
    ...cat,
    productCount: publishedProducts.filter((p) => p.categorySlug === cat.slug).length,
  }));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const db = ensureDb();
  return db.categories.find((c) => c.slug === slug);
}

export function createCategory(catData: Omit<Category, "id" | "productCount">): Category {
  const db = ensureDb();
  const newCat: Category = {
    ...catData,
    id: `cat-${Date.now()}`,
    productCount: 0,
  };
  db.categories.push(newCat);
  writeDb(db);
  return newCat;
}

export function updateCategory(id: string, updates: Partial<Category>): Category | null {
  const db = ensureDb();
  const index = db.categories.findIndex((c) => c.id === id);
  if (index === -1) return null;
  db.categories[index] = { ...db.categories[index], ...updates };
  writeDb(db);
  return db.categories[index];
}

export function deleteCategory(id: string): boolean {
  const db = ensureDb();
  const initialLen = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  if (db.categories.length === initialLen) return false;
  writeDb(db);
  return true;
}

// ------------------- ENQUIRIES -------------------
export function getEnquiries(): Enquiry[] {
  const db = ensureDb();
  return db.enquiries || [];
}

export function createEnquiry(data: Omit<Enquiry, "id" | "createdAt" | "status">): Enquiry {
  const db = ensureDb();
  const newEnquiry: Enquiry = {
    ...data,
    id: `enq-${Date.now()}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  db.enquiries.unshift(newEnquiry);
  writeDb(db);
  return newEnquiry;
}

export function updateEnquiryStatus(id: string, status: Enquiry["status"]): Enquiry | null {
  const db = ensureDb();
  const enq = db.enquiries.find((e) => e.id === id);
  if (!enq) return null;
  enq.status = status;
  writeDb(db);
  return enq;
}

// ------------------- ORDERS -------------------
export function getOrders(): Order[] {
  const db = ensureDb();
  return db.orders || [];
}

export function getOrderById(id: string): Order | undefined {
  const db = ensureDb();
  const searchId = id.trim().toLowerCase();
  return db.orders.find((o) => o.id.toLowerCase() === searchId);
}

/**
 * Privacy-preserving customer order lookup.
 * Requires matching both Order ID and registered Phone number.
 */
export function lookupOrder(orderId: string, phone: string): Order | null {
  const db = ensureDb();
  const cleanOrderId = orderId.trim().toLowerCase();
  const cleanInputPhone = phone.replace(/[^0-9]/g, "");

  if (!cleanOrderId || cleanInputPhone.length < 5) return null;

  const found = db.orders.find((o) => {
    if (o.id.toLowerCase() !== cleanOrderId) return false;
    const cleanOrderPhone = (o.phone || "").replace(/[^0-9]/g, "");
    return cleanOrderPhone.endsWith(cleanInputPhone) || cleanInputPhone.endsWith(cleanOrderPhone);
  });

  return found || null;
}

export function createOrder(orderData: Omit<Order, "id" | "createdAt">): Order {
  const db = ensureDb();
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  const now = new Date().toISOString();
  
  const initialHistory = orderData.history && orderData.history.length > 0
    ? orderData.history
    : [
        {
          timestamp: now,
          status: orderData.orderStatus || "Order Placed",
          note: `Order placed via ${orderData.paymentMethod || "COD"}`,
        },
      ];

  const newOrder: Order = {
    ...orderData,
    id: `ORD-${randomSuffix}`,
    history: initialHistory,
    createdAt: now,
    updatedAt: now,
  };
  db.orders.unshift(newOrder);
  writeDb(db);
  return newOrder;
}

export function updateOrder(id: string, updates: Partial<Order>): Order | null {
  const db = ensureDb();
  const index = db.orders.findIndex((o) => o.id.toLowerCase() === id.trim().toLowerCase());
  if (index === -1) return null;

  const current = db.orders[index];
  const now = new Date().toISOString();

  // If status is changing, automatically append to timeline history
  let updatedHistory = current.history || [];
  if (updates.orderStatus && updates.orderStatus !== current.orderStatus) {
    updatedHistory = [
      ...updatedHistory,
      {
        timestamp: now,
        status: updates.orderStatus,
        note: updates.internalNotes || `Status updated to ${updates.orderStatus}`,
      },
    ];
  }

  db.orders[index] = {
    ...current,
    ...updates,
    history: updatedHistory,
    updatedAt: now,
  };

  writeDb(db);
  return db.orders[index];
}

export function updateOrderStatus(
  id: string,
  orderStatus?: Order["orderStatus"],
  paymentStatus?: Order["paymentStatus"]
): Order | null {
  return updateOrder(id, {
    ...(orderStatus ? { orderStatus } : {}),
    ...(paymentStatus ? { paymentStatus } : {}),
  });
}

// ------------------- TESTIMONIALS -------------------
export function getTestimonials(): Testimonial[] {
  const db = ensureDb();
  return db.testimonials || [];
}

export function createTestimonial(data: Omit<Testimonial, "id" | "createdAt">): Testimonial {
  const db = ensureDb();
  const item: Testimonial = {
    ...data,
    id: `test-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  db.testimonials.unshift(item);
  writeDb(db);
  return item;
}

export function updateTestimonial(id: string, updates: Partial<Testimonial>): Testimonial | null {
  const db = ensureDb();
  const index = db.testimonials.findIndex((t) => t.id === id);
  if (index === -1) return null;
  db.testimonials[index] = { ...db.testimonials[index], ...updates };
  writeDb(db);
  return db.testimonials[index];
}

export function deleteTestimonial(id: string): boolean {
  const db = ensureDb();
  const initialLen = db.testimonials.length;
  db.testimonials = db.testimonials.filter((t) => t.id !== id);
  if (db.testimonials.length === initialLen) return false;
  writeDb(db);
  return true;
}

// ------------------- FAQS -------------------
export function getFaqs(): FAQ[] {
  const db = ensureDb();
  return db.faqs || [];
}

export function createFaq(data: Omit<FAQ, "id">): FAQ {
  const db = ensureDb();
  const item: FAQ = {
    ...data,
    id: `faq-${Date.now()}`,
  };
  db.faqs.push(item);
  writeDb(db);
  return item;
}

export function updateFaq(id: string, updates: Partial<FAQ>): FAQ | null {
  const db = ensureDb();
  const index = db.faqs.findIndex((f) => f.id === id);
  if (index === -1) return null;
  db.faqs[index] = { ...db.faqs[index], ...updates };
  writeDb(db);
  return db.faqs[index];
}

export function deleteFaq(id: string): boolean {
  const db = ensureDb();
  const initialLen = db.faqs.length;
  db.faqs = db.faqs.filter((f) => f.id !== id);
  if (db.faqs.length === initialLen) return false;
  writeDb(db);
  return true;
}

// ------------------- GALLERY -------------------
export function getGallery(): GalleryItem[] {
  const db = ensureDb();
  return db.gallery || [];
}

export function createGalleryItem(data: Omit<GalleryItem, "id" | "createdAt">): GalleryItem {
  const db = ensureDb();
  const item: GalleryItem = {
    ...data,
    id: `gal-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  db.gallery.unshift(item);
  writeDb(db);
  return item;
}

export function deleteGalleryItem(id: string): boolean {
  const db = ensureDb();
  const initialLen = db.gallery.length;
  db.gallery = db.gallery.filter((g) => g.id !== id);
  if (db.gallery.length === initialLen) return false;
  writeDb(db);
  return true;
}

// ------------------- SETTINGS & CONTENT -------------------
export function getSiteSettings(): ExtendedSiteSettings {
  const db = ensureDb();
  return db.settings || initialData.settings;
}

export function updateSiteSettings(settings: Partial<ExtendedSiteSettings>): ExtendedSiteSettings {
  const db = ensureDb();
  db.settings = { ...db.settings, ...settings };
  writeDb(db);
  return db.settings;
}

export function getPageContent(): PageContent {
  const db = ensureDb();
  return db.content || initialData.content;
}

export function updatePageContent(content: Partial<PageContent>): PageContent {
  const db = ensureDb();
  db.content = { ...db.content, ...content };
  writeDb(db);
  return db.content;
}

// ------------------- USERS / CUSTOMER ACCOUNTS -------------------
export function getUsers(): CustomerUser[] {
  const db = ensureDb();
  return db.users || [];
}

export function getUserById(id: string): CustomerUser | undefined {
  const db = ensureDb();
  return (db.users || []).find((u) => u.id === id);
}

export function getUserByPhoneOrEmail(identifier: string): CustomerUser | undefined {
  const db = ensureDb();
  const clean = identifier.trim().toLowerCase();
  const cleanPhone = identifier.replace(/[^0-9]/g, "");
  return (db.users || []).find(
    (u) =>
      (cleanPhone && u.phone.replace(/[^0-9]/g, "").includes(cleanPhone)) ||
      u.email.toLowerCase() === clean
  );
}

export function saveUser(userData: Omit<CustomerUser, "id" | "createdAt"> & { id?: string }): CustomerUser {
  const db = ensureDb();
  if (!db.users) db.users = [];

  if (userData.id) {
    const index = db.users.findIndex((u) => u.id === userData.id);
    if (index !== -1) {
      db.users[index] = {
        ...db.users[index],
        ...userData,
      };
      writeDb(db);
      return db.users[index];
    }
  }

  // Create new user
  const newUser: CustomerUser = {
    ...userData,
    id: userData.id || `usr-${Date.now()}`,
    addresses: userData.addresses || [],
    createdAt: new Date().toISOString(),
  };
  db.users.push(newUser);
  writeDb(db);
  return newUser;
}

export function addUserAddress(userId: string, addressData: Omit<CustomerAddress, "id">): CustomerUser | null {
  const db = ensureDb();
  if (!db.users) db.users = [];
  const user = db.users.find((u) => u.id === userId);
  if (!user) return null;

  const newAddress: CustomerAddress = {
    ...addressData,
    id: `addr-${Date.now()}`,
  };

  if (!user.addresses) user.addresses = [];
  if (newAddress.isDefault) {
    user.addresses.forEach((a) => (a.isDefault = false));
  }
  user.addresses.push(newAddress);
  writeDb(db);
  return user;
}

export function deleteUserAddress(userId: string, addressId: string): CustomerUser | null {
  const db = ensureDb();
  if (!db.users) db.users = [];
  const user = db.users.find((u) => u.id === userId);
  if (!user || !user.addresses) return null;

  user.addresses = user.addresses.filter((a) => a.id !== addressId);
  writeDb(db);
  return user;
}

// ------------------- MEDIA LIBRARY -------------------
export function getMedia(): MediaAsset[] {
  const db = ensureDb();
  return db.media || defaultMediaAssets;
}

export function getMediaById(id: string): MediaAsset | undefined {
  const db = ensureDb();
  return (db.media || defaultMediaAssets).find((m) => m.id === id);
}

export function saveMedia(asset: Partial<MediaAsset> & { id?: string }): MediaAsset {
  const db = ensureDb();
  if (!db.media) db.media = [...defaultMediaAssets];

  if (asset.id) {
    const idx = db.media.findIndex((m) => m.id === asset.id);
    if (idx !== -1) {
      db.media[idx] = { ...db.media[idx], ...asset };
      writeDb(db);
      logActivity("Admin", "Updated Media Asset", db.media[idx].filename);
      return db.media[idx];
    }
  }

  const newAsset: MediaAsset = {
    id: asset.id || `media-${Date.now()}`,
    filename: asset.filename || "image.jpg",
    originalName: asset.originalName || asset.filename || "Asset",
    fileType: asset.fileType || "image/jpeg",
    dimensions: asset.dimensions || "1200 × 800 px",
    fileSize: asset.fileSize || 0,
    url: asset.url || "",
    altEn: asset.altEn || "",
    altHi: asset.altHi || "",
    title: asset.title || "",
    caption: asset.caption || "",
    usage: asset.usage || "Catalogue & Content",
    uploadedAt: asset.uploadedAt || new Date().toISOString(),
  };

  db.media.unshift(newAsset);
  writeDb(db);
  logActivity("Admin", "Uploaded Media Asset", newAsset.filename);
  return newAsset;
}

export function deleteMedia(id: string): boolean {
  const db = ensureDb();
  if (!db.media) return false;
  const target = db.media.find((m) => m.id === id);
  db.media = db.media.filter((m) => m.id !== id);
  writeDb(db);
  if (target) {
    logActivity("Admin", "Deleted Media Asset", target.filename);
  }
  return true;
}

export function getMediaTotalSize(): number {
  const items = getMedia();
  return items.reduce((sum, item) => sum + (item.fileSize || 0), 0);
}

// ------------------- SERVICES CMS -------------------
export function getServices(): ServiceItem[] {
  const db = ensureDb();
  return db.services || defaultServices;
}

export function getServiceById(id: string): ServiceItem | undefined {
  const db = ensureDb();
  return (db.services || defaultServices).find((s) => s.id === id);
}

export function saveService(service: Partial<ServiceItem> & { id?: string }): ServiceItem {
  const db = ensureDb();
  if (!db.services) db.services = [...defaultServices];

  if (service.id) {
    const idx = db.services.findIndex((s) => s.id === service.id);
    if (idx !== -1) {
      db.services[idx] = { ...db.services[idx], ...service };
      writeDb(db);
      logActivity("Admin", "Updated Service", db.services[idx].title);
      return db.services[idx];
    }
  }

  const newService: ServiceItem = {
    id: service.id || `srv-${Date.now()}`,
    title: service.title || "New Service",
    titleHi: service.titleHi || "",
    description: service.description || "",
    descriptionHi: service.descriptionHi || "",
    category: service.category || "General",
    image: service.image || "/assets/bhaya-india-logo.png",
    featured: service.featured ?? false,
    status: service.status || "Published",
    order: service.order || db.services.length + 1,
    seoTitle: service.seoTitle || "",
    seoDescription: service.seoDescription || "",
    createdAt: new Date().toISOString(),
  };

  db.services.push(newService);
  writeDb(db);
  logActivity("Admin", "Created Service", newService.title);
  return newService;
}

export function deleteService(id: string): boolean {
  const db = ensureDb();
  if (!db.services) return false;
  const target = db.services.find((s) => s.id === id);
  db.services = db.services.filter((s) => s.id !== id);
  writeDb(db);
  if (target) logActivity("Admin", "Deleted Service", target.title);
  return true;
}

// ------------------- TEAM / CREATORS CMS -------------------
export function getTeam(): TeamMember[] {
  const db = ensureDb();
  return db.team || defaultTeam;
}

export function getTeamById(id: string): TeamMember | undefined {
  const db = ensureDb();
  return (db.team || defaultTeam).find((t) => t.id === id);
}

export function saveTeam(member: Partial<TeamMember> & { id?: string }): TeamMember {
  const db = ensureDb();
  if (!db.team) db.team = [...defaultTeam];

  if (member.id) {
    const idx = db.team.findIndex((t) => t.id === member.id);
    if (idx !== -1) {
      db.team[idx] = { ...db.team[idx], ...member };
      writeDb(db);
      logActivity("Admin", "Updated Team Member", db.team[idx].name);
      return db.team[idx];
    }
  }

  const newMember: TeamMember = {
    id: member.id || `team-${Date.now()}`,
    name: member.name || "Team Member",
    nameHi: member.nameHi || "",
    role: member.role || "Specialist",
    roleHi: member.roleHi || "",
    bio: member.bio || "",
    bioHi: member.bioHi || "",
    image: member.image || "/assets/bhaya-india-logo.png",
    order: member.order || db.team.length + 1,
    status: member.status || "Active",
    createdAt: new Date().toISOString(),
  };

  db.team.push(newMember);
  writeDb(db);
  logActivity("Admin", "Added Team Member", newMember.name);
  return newMember;
}

export function deleteTeam(id: string): boolean {
  const db = ensureDb();
  if (!db.team) return false;
  const target = db.team.find((t) => t.id === id);
  db.team = db.team.filter((t) => t.id !== id);
  writeDb(db);
  if (target) logActivity("Admin", "Deleted Team Member", target.name);
  return true;
}

// ------------------- BLOG / PUBLICATIONS CMS -------------------
export function getBlogs(): BlogPost[] {
  const db = ensureDb();
  return db.blogs || defaultBlogs;
}

export function getBlogById(id: string): BlogPost | undefined {
  const db = ensureDb();
  return (db.blogs || defaultBlogs).find((b) => b.id === id);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  const db = ensureDb();
  return (db.blogs || defaultBlogs).find((b) => b.slug === slug);
}

export function saveBlog(post: Partial<BlogPost> & { id?: string }): BlogPost {
  const db = ensureDb();
  if (!db.blogs) db.blogs = [...defaultBlogs];

  if (post.id) {
    const idx = db.blogs.findIndex((b) => b.id === post.id);
    if (idx !== -1) {
      db.blogs[idx] = { ...db.blogs[idx], ...post };
      writeDb(db);
      logActivity("Admin", "Updated Publication", db.blogs[idx].title);
      return db.blogs[idx];
    }
  }

  const newPost: BlogPost = {
    id: post.id || `blog-${Date.now()}`,
    title: post.title || "Untitled Article",
    titleHi: post.titleHi || "",
    slug:
      post.slug ||
      (post.title || "article")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
    excerpt: post.excerpt || "",
    excerptHi: post.excerptHi || "",
    content: post.content || "",
    contentHi: post.contentHi || "",
    author: post.author || "BHAYA INDIA Editorial Desk",
    publishedAt: post.publishedAt || new Date().toISOString(),
    featuredImage: post.featuredImage || "/assets/bhaya-india-logo.png",
    category: post.category || "General",
    tags: post.tags || ["Business"],
    status: post.status || "Published",
    seoTitle: post.seoTitle || post.title || "",
    seoDescription: post.seoDescription || post.excerpt || "",
    canonical: post.canonical || `https://bhayaindia.com/blog/${post.slug || "article"}`,
    ogImage: post.ogImage || post.featuredImage || "/assets/bhaya-india-logo.png",
  };

  db.blogs.unshift(newPost);
  writeDb(db);
  logActivity("Admin", "Created Publication", newPost.title);
  return newPost;
}

export function deleteBlog(id: string): boolean {
  const db = ensureDb();
  if (!db.blogs) return false;
  const target = db.blogs.find((b) => b.id === id);
  db.blogs = db.blogs.filter((b) => b.id !== id);
  writeDb(db);
  if (target) logActivity("Admin", "Deleted Publication", target.title);
  return true;
}

// ------------------- GLOBAL SEO SETTINGS -------------------
export function getGlobalSeoSettings(): GlobalSeoSettings {
  const db = ensureDb();
  return db.seoSettings || defaultGlobalSeoSettings;
}

export function updateGlobalSeoSettings(settings: Partial<GlobalSeoSettings>): GlobalSeoSettings {
  const db = ensureDb();
  db.seoSettings = {
    ...(db.seoSettings || defaultGlobalSeoSettings),
    ...settings,
  };
  writeDb(db);
  logActivity("Admin", "Updated Global SEO Settings", "Global SEO Control Center");
  return db.seoSettings;
}

// ------------------- PAGE-LEVEL SEO -------------------
export function getAllPageSeo(): Record<string, PageSeoRecord> {
  const db = ensureDb();
  return db.seoPages || defaultPageSeoRecords;
}

export function getPageSeo(path: string): PageSeoRecord | undefined {
  const all = getAllPageSeo();
  return all[path];
}

export function savePageSeo(path: string, seo: Partial<PageSeoRecord>): PageSeoRecord {
  const db = ensureDb();
  if (!db.seoPages) db.seoPages = { ...defaultPageSeoRecords };

  const existing = db.seoPages[path] || {
    path,
    pageName: seo.pageName || path,
    pageNameHi: seo.pageNameHi,
    seoTitle: seo.seoTitle || "BHAYA INDIA",
    metaDescription: seo.metaDescription || "",
    canonicalUrl: seo.canonicalUrl || `https://bhayaindia.com${path}`,
    ogTitle: seo.ogTitle || seo.seoTitle || "BHAYA INDIA",
    ogDescription: seo.ogDescription || seo.metaDescription || "",
    ogImage: seo.ogImage || "/assets/bhaya-india-logo.png",
    twitterTitle: seo.twitterTitle || seo.seoTitle || "BHAYA INDIA",
    twitterDescription: seo.twitterDescription || seo.metaDescription || "",
    twitterImage: seo.twitterImage || "/assets/bhaya-india-logo.png",
    robots: (seo.robots as PageSeoRecord["robots"]) || "index, follow",
    schemaType: (seo.schemaType as PageSeoRecord["schemaType"]) || "WebSite",
    isIndexable: seo.isIndexable ?? true,
    updatedAt: new Date().toISOString(),
  };

  db.seoPages[path] = {
    ...existing,
    ...seo,
    updatedAt: new Date().toISOString(),
  };

  writeDb(db);
  logActivity("Admin", "Updated Page SEO", `Route ${path}`);
  return db.seoPages[path];
}

// ------------------- REDIRECTS -------------------
export function getRedirects(): RedirectRule[] {
  const db = ensureDb();
  return db.redirects || [];
}

export function saveRedirect(rule: Omit<RedirectRule, "id" | "createdAt"> & { id?: string }): RedirectRule {
  const db = ensureDb();
  if (!db.redirects) db.redirects = [];

  const newRule: RedirectRule = {
    id: rule.id || `redir-${Date.now()}`,
    source: rule.source.startsWith("/") ? rule.source : `/${rule.source}`,
    destination: rule.destination,
    statusCode: rule.statusCode || 301,
    createdAt: new Date().toISOString(),
  };

  const idx = db.redirects.findIndex((r) => r.id === newRule.id || r.source === newRule.source);
  if (idx !== -1) {
    db.redirects[idx] = newRule;
  } else {
    db.redirects.unshift(newRule);
  }

  writeDb(db);
  logActivity("Admin", "Saved 301 Redirect", `${newRule.source} → ${newRule.destination}`);
  return newRule;
}

export function deleteRedirect(id: string): boolean {
  const db = ensureDb();
  if (!db.redirects) return false;
  db.redirects = db.redirects.filter((r) => r.id !== id);
  writeDb(db);
  logActivity("Admin", "Deleted Redirect", `Rule ID ${id}`);
  return true;
}

// ------------------- ACTIVITY LOGS -------------------
export function getActivityLogs(): ActivityLogItem[] {
  const db = ensureDb();
  return db.activityLogs || defaultActivityLogs;
}

export function logActivity(user: string, action: string, object: string, details?: string): ActivityLogItem {
  const db = ensureDb();
  if (!db.activityLogs) db.activityLogs = [...defaultActivityLogs];

  const log: ActivityLogItem = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    user,
    action,
    object,
    details: details || "",
    timestamp: new Date().toISOString(),
  };

  db.activityLogs.unshift(log);
  // Keep last 150 items
  if (db.activityLogs.length > 150) {
    db.activityLogs = db.activityLogs.slice(0, 150);
  }

  writeDb(db);
  return log;
}

// ------------------- COUPONS & DISCOUNTS -------------------
export function normalizeCouponCode(code: string): string {
  return String(code || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, "");
}

function parseDateBoundary(dateStr: string, endOfDay: boolean): number | null {
  const raw = String(dateStr || "").trim();
  if (!raw) return null;
  // If YYYY-MM-DD, interpret in IST (+05:30) boundary
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const iso = endOfDay ? `${raw}T23:59:59.999+05:30` : `${raw}T00:00:00.000+05:30`;
    const parsed = Date.parse(iso);
    return Number.isNaN(parsed) ? null : parsed;
  }
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? null : parsed;
}

export function computeCouponStatus(coupon: Coupon, nowMs = Date.now()): CouponComputedStatus {
  if (!coupon.isActive) return "Disabled";
  const expiryMs = parseDateBoundary(coupon.expiryDate, true);
  if (expiryMs !== null && nowMs > expiryMs) return "Expired";
  const startMs = parseDateBoundary(coupon.startDate, false);
  if (startMs !== null && nowMs < startMs) return "Scheduled";
  return "Active";
}

export function getCoupons(): Coupon[] {
  const db = ensureDb();
  return db.coupons || [];
}

export function getCouponById(id: string): Coupon | undefined {
  const db = ensureDb();
  return (db.coupons || []).find((c) => c.id === id);
}

export function getCouponByCode(code: string): Coupon | undefined {
  const normalized = normalizeCouponCode(code);
  if (!normalized) return undefined;
  const db = ensureDb();
  return (db.coupons || []).find((c) => normalizeCouponCode(c.code) === normalized);
}

export function createCoupon(
  data: Omit<Coupon, "id" | "usageCount" | "createdAt" | "updatedAt">
): Coupon {
  const db = ensureDb();
  if (!db.coupons) db.coupons = [];
  const normalizedCode = normalizeCouponCode(data.code);
  if (!normalizedCode) {
    throw new Error("Coupon code is required.");
  }
  if (db.coupons.some((c) => normalizeCouponCode(c.code) === normalizedCode)) {
    throw new Error(`Coupon code "${normalizedCode}" already exists.`);
  }

  const now = new Date().toISOString();
  const newCoupon: Coupon = {
    ...data,
    id: `cpn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    code: normalizedCode,
    usageCount: 0,
    createdAt: now,
    updatedAt: now,
  };
  db.coupons.unshift(newCoupon);
  writeDb(db);
  logActivity("Admin", "Created Coupon", newCoupon.code, `Type: ${newCoupon.discountType}, Value: ${newCoupon.discountValue}`);
  return newCoupon;
}

export function updateCoupon(id: string, updates: Partial<Coupon>): Coupon | null {
  const db = ensureDb();
  if (!db.coupons) return null;
  const idx = db.coupons.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const current = db.coupons[idx];
  let nextCode = current.code;
  if (typeof updates.code === "string" && updates.code.trim()) {
    nextCode = normalizeCouponCode(updates.code);
    if (!nextCode) throw new Error("Invalid coupon code.");
    const conflict = db.coupons.some((c) => c.id !== id && normalizeCouponCode(c.code) === nextCode);
    if (conflict) {
      throw new Error(`Coupon code "${nextCode}" already exists.`);
    }
  }

  db.coupons[idx] = {
    ...current,
    ...updates,
    id: current.id,
    code: nextCode,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  };
  writeDb(db);
  logActivity("Admin", "Updated Coupon", db.coupons[idx].code);
  return db.coupons[idx];
}

export function deleteCoupon(id: string): boolean {
  const db = ensureDb();
  if (!db.coupons) return false;
  const target = db.coupons.find((c) => c.id === id);
  if (!target) return false;
  db.coupons = db.coupons.filter((c) => c.id !== id);
  writeDb(db);
  logActivity("Admin", "Deleted Coupon", target.code);
  return true;
}

export function getCouponRedemptions(couponId?: string): CouponRedemption[] {
  const db = ensureDb();
  const all = db.couponRedemptions || [];
  if (!couponId) return all;
  return all.filter((r) => r.couponId === couponId);
}

function normalizeCustomerKey(identifier: string): string {
  const trimmed = String(identifier || "").trim().toLowerCase();
  if (!trimmed) return "";
  if (trimmed.includes("@")) return trimmed;
  const digits = trimmed.replace(/[^0-9]/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits || trimmed;
}

export function recordCouponRedemption(
  entry: Omit<CouponRedemption, "id" | "redeemedAt">
): CouponRedemption {
  const db = ensureDb();
  if (!db.couponRedemptions) db.couponRedemptions = [];
  if (!db.coupons) db.coupons = [];

  const record: CouponRedemption = {
    ...entry,
    id: `red-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    customerIdentifier: normalizeCustomerKey(entry.customerIdentifier) || "guest",
    redeemedAt: new Date().toISOString(),
  };

  db.couponRedemptions.unshift(record);
  const coupon = db.coupons.find((c) => c.id === entry.couponId);
  if (coupon) {
    coupon.usageCount = (coupon.usageCount || 0) + 1;
    coupon.updatedAt = new Date().toISOString();
  }
  writeDb(db);
  return record;
}

export interface CartValidationItemInput {
  id?: string;
  productId?: string;
  slug?: string;
  quantity: number;
}

export interface CouponValidationResult {
  valid: boolean;
  code: string;
  error?: string;
  errorHi?: string;
  coupon?: Coupon;
  subtotal: number;
  eligibleSubtotal: number;
  discountAmount: number;
  freeShipping: boolean;
  finalTotal: number;
}

export function validateCouponServerSide(params: {
  code: string;
  items: CartValidationItemInput[];
  customerIdentifier?: string;
}): CouponValidationResult {
  const normalizedCode = normalizeCouponCode(params.code);
  if (!normalizedCode) {
    return {
      valid: false,
      code: "",
      error: "Please enter a valid coupon code.",
      errorHi: "कृपया सही कूपन कोड डालें।",
      subtotal: 0,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: 0,
    };
  }

  const db = ensureDb();
  const allProducts = db.products || [];
  const productByKey = new Map<string, Product>();
  for (const p of allProducts) {
    productByKey.set(p.id, p);
    if (p.slug) productByKey.set(p.slug, p);
  }

  // Always compute item prices from server database — never trust client prices
  let subtotal = 0;
  const resolvedItems: Array<{ product: Product; quantity: number; lineTotal: number }> = [];

  for (const raw of params.items || []) {
    const qty = Math.max(1, Math.min(1000, parseInt(String(raw.quantity), 10) || 1));
    const key = String(raw.productId || raw.id || raw.slug || "").trim();
    const matched = productByKey.get(key) || (raw.slug ? productByKey.get(String(raw.slug)) : undefined);
    if (!matched) continue;
    const unitPrice = matched.price !== null && matched.price > 0 ? Number(matched.price) : 0;
    const lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    resolvedItems.push({ product: matched, quantity: qty, lineTotal });
  }

  if (resolvedItems.length === 0 || subtotal <= 0) {
    return {
      valid: false,
      code: normalizedCode,
      error: "Your cart does not contain eligible priced items for a coupon.",
      errorHi: "आपके कार्ट में इस कूपन के लिए कोई योग्य प्रोडक्ट नहीं है।",
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }

  const coupon = (db.coupons || []).find((c) => normalizeCouponCode(c.code) === normalizedCode);
  if (!coupon) {
    return {
      valid: false,
      code: normalizedCode,
      error: "Invalid coupon code. Please check and try again.",
      errorHi: "यह कूपन कोड सही नहीं है। कृपया जांच कर फिर से कोशिश करें।",
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }

  const status = computeCouponStatus(coupon);
  if (status === "Disabled") {
    return {
      valid: false,
      code: coupon.code,
      error: "This coupon is currently disabled.",
      errorHi: "यह कूपन अभी बंद है।",
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }
  if (status === "Scheduled") {
    return {
      valid: false,
      code: coupon.code,
      error: `This coupon will be active from ${coupon.startDate}.`,
      errorHi: `यह कूपन ${coupon.startDate} से लागू होगा।`,
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }
  if (status === "Expired") {
    return {
      valid: false,
      code: coupon.code,
      error: "This coupon has expired.",
      errorHi: "इस कूपन की समय सीमा समाप्त हो गई है।",
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }

  if (coupon.totalUsageLimit && coupon.totalUsageLimit > 0 && (coupon.usageCount || 0) >= coupon.totalUsageLimit) {
    return {
      valid: false,
      code: coupon.code,
      error: "This coupon has reached its maximum usage limit.",
      errorHi: "इस कूपन के उपयोग की सीमा पूरी हो चुकी है।",
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }

  const customerKey = normalizeCustomerKey(params.customerIdentifier || "");
  if (customerKey && coupon.perCustomerLimit && coupon.perCustomerLimit > 0) {
    const customerUses = (db.couponRedemptions || []).filter(
      (r) => r.couponId === coupon.id && normalizeCustomerKey(r.customerIdentifier) === customerKey
    ).length;
    if (customerUses >= coupon.perCustomerLimit) {
      return {
        valid: false,
        code: coupon.code,
        error: "You have already used this coupon the maximum number of times.",
        errorHi: "आप इस कूपन का अधिकतम उपयोग पहले ही कर चुके हैं।",
        subtotal,
        eligibleSubtotal: 0,
        discountAmount: 0,
        freeShipping: false,
        finalTotal: subtotal,
      };
    }
  }

  // Scope filtering
  let eligibleSubtotal = subtotal;
  if (coupon.scope === "products") {
    const allowedIds = new Set(coupon.applicableProductIds || []);
    eligibleSubtotal = resolvedItems
      .filter((i) => allowedIds.has(i.product.id) || allowedIds.has(i.product.slug))
      .reduce((sum, i) => sum + i.lineTotal, 0);
  } else if (coupon.scope === "categories") {
    const allowedCats = new Set((coupon.applicableCategorySlugs || []).map((s) => s.toLowerCase()));
    eligibleSubtotal = resolvedItems
      .filter((i) => allowedCats.has((i.product.categorySlug || "").toLowerCase()))
      .reduce((sum, i) => sum + i.lineTotal, 0);
  }

  if (eligibleSubtotal <= 0) {
    return {
      valid: false,
      code: coupon.code,
      error: "This coupon does not apply to the items in your cart.",
      errorHi: "यह कूपन आपके कार्ट के प्रोडक्ट्स पर लागू नहीं होता।",
      subtotal,
      eligibleSubtotal: 0,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }

  const minCart = Number(coupon.minCartValue || 0);
  if (minCart > 0 && subtotal < minCart) {
    return {
      valid: false,
      code: coupon.code,
      error: `Minimum order value of ₹${minCart.toLocaleString("en-IN")} is required for this coupon.`,
      errorHi: `इस कूपन के लिए कम से कम ₹${minCart.toLocaleString("en-IN")} का ऑर्डर जरूरी है।`,
      subtotal,
      eligibleSubtotal,
      discountAmount: 0,
      freeShipping: false,
      finalTotal: subtotal,
    };
  }

  let discountAmount = 0;
  let freeShipping = false;

  if (coupon.discountType === "percentage") {
    const pct = Math.max(0, Math.min(100, Number(coupon.discountValue) || 0));
    discountAmount = Math.round((eligibleSubtotal * pct) / 100);
    if (coupon.maxDiscountAmount && coupon.maxDiscountAmount > 0) {
      discountAmount = Math.min(discountAmount, Number(coupon.maxDiscountAmount));
    }
    discountAmount = Math.min(discountAmount, eligibleSubtotal);
  } else if (coupon.discountType === "fixed") {
    discountAmount = Math.min(Math.max(0, Number(coupon.discountValue) || 0), eligibleSubtotal);
  } else if (coupon.discountType === "free_shipping") {
    discountAmount = 0;
    freeShipping = true;
  }

  const finalTotal = Math.max(0, subtotal - discountAmount);

  return {
    valid: true,
    code: coupon.code,
    coupon,
    subtotal,
    eligibleSubtotal,
    discountAmount,
    freeShipping,
    finalTotal,
  };
}

// ------------------- GLOBAL ADMIN SEARCH -------------------
export interface AdminSearchResult {
  type: "Product" | "Order" | "Lead" | "Blog" | "FAQ" | "Service" | "Media" | "SEO Page" | "Coupon";
  title: string;
  subtitle: string;
  href: string;
}

export function adminGlobalSearch(query: string): AdminSearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const results: AdminSearchResult[] = [];

  const db = ensureDb();

  // Search Products
  (db.products || []).forEach((p) => {
    if (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ) {
      results.push({
        type: "Product",
        title: p.name,
        subtitle: `SKU: ${p.sku} • ₹${p.price || "Quote"} • ${p.category}`,
        href: `/admin/products`,
      });
    }
  });

  // Search Orders
  (db.orders || []).forEach((o) => {
    if (
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.phone.toLowerCase().includes(q)
    ) {
      results.push({
        type: "Order",
        title: `${o.id} — ${o.customerName}`,
        subtitle: `₹${o.totalAmount} • ${o.orderStatus} • ${o.paymentStatus}`,
        href: `/admin/orders`,
      });
    }
  });

  // Search Leads
  (db.enquiries || []).forEach((e) => {
    if (
      e.name.toLowerCase().includes(q) ||
      e.mobile.includes(q) ||
      e.productName.toLowerCase().includes(q) ||
      (e.businessName && e.businessName.toLowerCase().includes(q))
    ) {
      results.push({
        type: "Lead",
        title: `${e.name} (${e.type || "Enquiry"})`,
        subtitle: `${e.productName} • ${e.mobile} • ${e.status}`,
        href: `/admin/enquiries`,
      });
    }
  });

  // Search Blogs
  (db.blogs || defaultBlogs).forEach((b) => {
    if (
      b.title.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q)
    ) {
      results.push({
        type: "Blog",
        title: b.title,
        subtitle: `${b.category} • /blog/${b.slug}`,
        href: `/admin/blog`,
      });
    }
  });

  // Search FAQs
  (db.faqs || []).forEach((f) => {
    if (f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)) {
      results.push({
        type: "FAQ",
        title: f.question,
        subtitle: `${f.category} FAQ`,
        href: `/admin/faqs`,
      });
    }
  });

  // Search Services
  (db.services || defaultServices).forEach((s) => {
    if (s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) {
      results.push({
        type: "Service",
        title: s.title,
        subtitle: s.category,
        href: `/admin/services`,
      });
    }
  });

  // Search Media
  (db.media || defaultMediaAssets).forEach((m) => {
    if (
      m.filename.toLowerCase().includes(q) ||
      m.altEn.toLowerCase().includes(q) ||
      m.altHi.includes(q) ||
      (m.title && m.title.toLowerCase().includes(q))
    ) {
      results.push({
        type: "Media",
        title: m.filename,
        subtitle: m.altEn || m.dimensions || "Media Asset",
        href: `/admin/media`,
      });
    }
  });

  // Search Coupons
  (db.coupons || []).forEach((c) => {
    if (
      c.code.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q))
    ) {
      results.push({
        type: "Coupon",
        title: c.code,
        subtitle: `${c.discountType} • ${computeCouponStatus(c)} • Used ${c.usageCount || 0}x`,
        href: "/admin/coupons",
      });
    }
  });

  // Search SEO Records
  const seoPages = db.seoPages || defaultPageSeoRecords;
  Object.values(seoPages).forEach((page) => {
    if (page.pageName.toLowerCase().includes(q) || page.path.toLowerCase().includes(q)) {
      results.push({
        type: "SEO Page",
        title: `${page.pageName} (${page.path})`,
        subtitle: page.seoTitle,
        href: `/admin/seo?page=${encodeURIComponent(page.path)}`,
      });
    }
  });

  return results.slice(0, 15);
}


