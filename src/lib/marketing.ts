// Content for the Digital Marketing page (/services/digital-marketing), which
// focuses on Spereon's Banquet & Hospitality Marketing specialisation.

export const banquetServices = [
  "Social Media Management",
  "Venue Reels & Content Strategy",
  "Wedding & Event Campaigns",
  "Google Business Profile Optimization",
  "Local SEO",
  "Paid Advertising",
  "Lead Generation",
] as const;

export const banquetAudience = [
  "Banquet halls",
  "Wedding venues",
  "Event spaces",
] as const;

export const capabilities = [
  {
    icon: "Lightbulb",
    title: "Creative Strategy",
    desc: "We start with your audience and goals, then shape the ideas, messaging and campaign plan around them.",
  },
  {
    icon: "PenTool",
    title: "Content Creation",
    desc: "Posts, reels, ad creatives and copy that stay true to your brand and are made for each platform.",
  },
  {
    icon: "Target",
    title: "Audience Targeting",
    desc: "Reaching the people most likely to care, by location, interests and intent, across social and search.",
  },
  {
    icon: "ChartLine",
    title: "Performance Optimization",
    desc: "Tracking what works, testing what could work better, and refining campaigns while they run.",
  },
] as const;

// ---------------------------------------------------------------------------
// Homepage copy (design doc section 8). Shared with the marketing page.

export type Force = {
  key: "creativity" | "strategy" | "technology" | "data";
  number: string;
  name: string;
  title: string;
  body: string;
};

export const forces: Force[] = [
  {
    key: "creativity",
    number: "01",
    name: "Creativity",
    title: "Ideas worth stopping for.",
    body: "Posts, reels and ads that look like you and feel made for each platform.",
  },
  {
    key: "strategy",
    number: "02",
    name: "Strategy",
    title: "A plan before a post.",
    body: "We start with your audience, goals and budget, then choose the channels that earn a place.",
  },
  {
    key: "technology",
    number: "03",
    name: "Technology",
    title: "The right tools, set up properly.",
    body: "Ad accounts, tracking and your Google Business Profile configured so every enquiry is captured.",
  },
  {
    key: "data",
    number: "04",
    name: "Data",
    title: "Numbers that make decisions.",
    body: "We watch what brings enquiries, drop what does not and move budget to what works.",
  },
];

export type Benefit = {
  icon: "images" | "film" | "megaphone" | "search" | "map" | "chats";
  title: string;
  body: string;
};

export const benefits: Benefit[] = [
  {
    icon: "images",
    title: "A feed that keeps showing up.",
    body: "Social media management: planned, designed and published for you, in your brand's voice.",
  },
  {
    icon: "film",
    title: "Videos people watch to the end.",
    body: "Reels and short video, scripted and edited for each platform.",
  },
  {
    icon: "megaphone",
    title: "Ads that pay their way.",
    body: "Performance marketing across social and search, targeted by location, interest and intent, and adjusted while it runs.",
  },
  {
    icon: "search",
    title: "Found when people search.",
    body: "SEO and content strategy that helps the right pages rank.",
  },
  {
    icon: "map",
    title: "First on the map.",
    body: "Google Business Profile optimisation and local SEO so nearby customers find you first.",
  },
  {
    icon: "chats",
    title: "Enquiries, not just likes.",
    body: "Lead generation campaigns built around real enquiries.",
  },
];

export const featuredBenefit = {
  title: "Make your venue the first choice for every celebration.",
  body: "Banquet and hospitality marketing for banquet halls, wedding venues and event spaces.",
  href: "/services/digital-marketing#banquet",
  linkLabel: "See banquet marketing",
};

export const homeTagline =
  "The right customers are already searching. We make sure they find you, trust you and choose you.";

export const steps = [
  {
    title: "Free consultation.",
    body: "Tell us about your business, customers and goals. We will tell you honestly where marketing can help.",
  },
  {
    title: "A clear plan.",
    body: "Channels, content, budget and what success looks like, written down before anything goes live.",
  },
  {
    title: "Launch and improve.",
    body: "We run the campaigns, report what is working and keep refining.",
  },
] as const;

export type Faq = { q: string; a: string };

export const marketingFaqs: Faq[] = [
  {
    q: "What happens in the free consultation?",
    a: "We talk about your business, your customers and your goals, then share our honest view of which channels make sense for you. There is no obligation to continue.",
  },
  {
    q: "Which businesses do you work with?",
    a: "Growing businesses that want more enquiries from the right people. We have a dedicated specialty in banquet halls, wedding venues and event spaces.",
  },
  {
    q: "Can I pick just one service?",
    a: "Yes. You can start with a single channel, like social media or Google Business Profile, and add more when it makes sense.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the channels and the amount of content you need. After the consultation you get a clear plan with the costs written down.",
  },
  {
    q: "How soon will I see results?",
    a: "It depends on the channel. Paid campaigns can start bringing enquiries soon after launch, while SEO usually builds over several months. We set expectations in your plan.",
  },
  {
    q: "How will I know it is working?",
    a: "We report on reach, engagement and enquiries, so you can see which channels bring customers and where the budget goes.",
  },
  {
    q: "Do you create the content?",
    a: "Yes. We create posts, reels, ad creatives and copy. We may ask for photos, videos or access to your venue or business so the content feels like you.",
  },
  {
    q: "Do you also build software?",
    a: "We build our own ready to use products, like StaffTrack HRMS and GlamPower salon management, available on subscription.",
  },
  {
    q: "Do you offer market research?",
    a: "Yes. We run competitor analysis, market analysis and customer research to help you make better decisions.",
  },
];

// Real results and client reviews only (SKILL.md B8: never invent proof).
// The proof section stays hidden while both lists are empty.
export type ProofStat = { value: string; label: string };
export type Review = { quote: string; name: string; role: string };

export const marketingProof: { stats: ProofStat[]; reviews: Review[] } = {
  stats: [],
  reviews: [],
};
