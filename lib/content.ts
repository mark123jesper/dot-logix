export type Service = {
  id: string;
  title: string;
  copy: string;
  tags: string[];
};

export const slides = [
  {
    kicker: "Featured",
    title: "Featured",
    lede: "We are a Manila-based website design, digital marketing and social media studio. (dot)Logix brand tenders and marketing strategies always serve up unique websites, coded with today's modern technologies by handpicked designers and multi-talented developers.",
    scene: "city",
  },
  {
    kicker: "Ideas that connect",
    title: "Pieces that fit",
    lede: "Every brand arrives as a scatter of fragments — a voice, a product, an audience. We find the edges that click together and build the picture people remember.",
    scene: "puzzles",
  },
  {
    kicker: "Built to perform",
    title: "Design that ships",
    lede: "Strategy, design and engineering in one room. That is how a campaign, a site and an app stop feeling like three projects and start behaving like one system.",
    scene: "synthwave",
  },
] as const;

export const services: Service[] = [
  {
    id: "uiux",
    title: "UI / UX",
    copy: "For the comfort of users. Research, flows and interfaces that make the complicated feel obvious.",
    tags: ["Research", "Prototyping", "Design systems"],
  },
  {
    id: "web",
    title: "Web",
    copy: "From websites to web apps. Fast, accessible builds that hold up on real devices and real networks.",
    tags: ["Next.js", "Headless CMS", "E-commerce"],
  },
  {
    id: "apps",
    title: "Apps",
    copy: "From phones to tablets to wearable devices. Native-feeling products with a single source of truth.",
    tags: ["iOS / Android", "React Native", "Wearables"],
  },
  {
    id: "market",
    title: "Market",
    copy: "Dominate the market. Grow your business with search, social and paid media that compounds.",
    tags: ["SEO", "Paid social", "CRO"],
  },
];

export const offices = [
  {
    city: "New York",
    region: "Union Square",
    address: "112 West 34th Street, 18th Floor, New York, NY 10003",
    phone: "1-646-661-7828",
    fax: "1-888-308-8990",
  },
  {
    city: "Metro Manila",
    region: "Home studio",
    address: "Bonifacio Global City, Taguig, Metro Manila, Philippines",
    phone: "+63 2 8800 1123",
    fax: "1-888-308-8990",
  },
  {
    city: "DC Metro",
    region: "Connecticut Ave",
    address: "1101 Connecticut Avenue NW, Suite 450, Washington, DC 20036",
    phone: "1-202-900-8859",
    fax: "1-888-308-8990",
  },
  {
    city: "Nashville",
    region: "Church Street",
    address: "424 Church St, Suite 2000, Nashville, TN 37219",
    phone: "1-615-800-8922",
    fax: "1-888-308-8990",
  },
];

export const capabilities = [
  "Brand Strategy",
  "Website Design",
  "Digital Marketing",
  "Website Development",
  "Mobile App Development",
  "Social Media Management",
  "Search Engine Optimization",
  "Pay-per-Click Management",
  "Conversion Rate Optimization",
];

export const quotes = [
  {
    text: "Opportunity does not knock, it presents itself when you beat down the door.",
    author: "Kyle Chandler",
  },
  {
    text: "Creativity is intelligence having fun.",
    author: "Albert Einstein",
  },
  {
    text: "Life is 10% what happens to you and 90% how you react to it.",
    author: "Charles R. Swindoll",
  },
  {
    text: "In theory there is no difference between theory and practice. In practice there is.",
    author: "Yogi Berra",
  },
];

export const industries = [
  { title: "B2B", copy: "Products or services to businesses.", icon: "grid" },
  { title: "Non-profit", copy: "Social responsibility to just plain caring.", icon: "heart" },
  { title: "B2C", copy: "Products or services to end-user consumers.", icon: "users" },
  { title: "Mobile", copy: "Mobile apps, mobile sites and wearable tech.", icon: "device" },
  { title: "SEO / Social", copy: "Attract your market and build your business.", icon: "signal" },
  { title: "E-commerce", copy: "Enterprise ecommerce to brick and mortar.", icon: "bag" },
];

export const expertise = [
  {
    title: "Strategy",
    items: ["Brand Positioning", "Brand Voice", "Marketing", "Direct Response"],
  },
  {
    title: "Creative",
    items: ["Identity Design", "Visual Design", "Interactive Design", "UX/UI Design"],
  },
  {
    title: "Technology",
    items: ["Websites", "Mobile Apps", "Web Applications", "Platform Migration"],
  },
];

export const founders = [
  { name: "Mark Jesper Pillerva", role: "Founder & Creative Director", initials: "MP" },
  { name: "Jonalyn Adres", role: "Partner, Strategy", initials: "JA" },
  { name: "Francisco Fuentebella Jr.", role: "Partner, Technology", initials: "FF" },
];

export const menuLinks = [
  { label: "What we do", href: "#work" },
  { label: "Offices", href: "#offices" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Experience", href: "#experience" },
  { label: "Founders", href: "#founders" },
  { label: "Contact", href: "#contact" },
];

export const marqueeWords = [
  "Brand strategy",
  "Website design",
  "Web development",
  "Mobile apps",
  "Social media",
  "Search",
  "Conversion",
];
