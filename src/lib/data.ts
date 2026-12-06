export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  status?: "in-progress";
  // App screenshots shown in the showcase carousel. Drop images into
  // public/products/<slug>/ and list them here; while the files are missing
  // the UI falls back to the gradient mock window automatically.
  screenshots?: string[];
  features: string[];
  modules: { title: string; desc: string }[];
};

export const products: Product[] = [
  {
    slug: "stafftrack-hrms",
    name: "StaffTrack HRMS",
    tagline: "Your entire HR department, in one app.",
    description:
      "A complete HR management platform covering attendance with geolocation, leave workflows, payroll automation, salary slips, travel expenses, and multi-company administration — on mobile.",
    accent: "from-[#274690] to-[#4F7FFF]",
    screenshots: [
      "/products/stafftrack-hrms/0.png",
      "/products/stafftrack-hrms/1.png",
      "/products/stafftrack-hrms/2.png",
      "/products/stafftrack-hrms/3.png",
      "/products/stafftrack-hrms/4.png",
      "/products/stafftrack-hrms/5.png",
      "/products/stafftrack-hrms/6.png",
    ],
    features: [
      "Geolocation attendance & selfie check-in",
      "Leave management with approval flows",
      "Attendance & CRM Reports",
      "Travel & expense tracking",
      "Holiday calendars & shift settings",
      "Reports, exports & multi-company support",
    ],
    modules: [
      { title: "Attendance", desc: "GPS check-in/out, late marking, and monthly summaries." },
      { title: "Report", desc: "One-click report runs with downloadable report slips." },
      { title: "Leave", desc: "Policies, balances, and multi-level approvals." },
      { title: "Admin Console", desc: "Company-wide settings, roles, and analytics." },
    ],
  },
  {
    slug: "parlour-management-system",
    name: "Glampower",
    tagline: "Total Salon Management App.",
    description:
      "Glampower is a complete salon management app built for Glampower Salon & Spa. It helps salon owners and staff manage everything from client records to billing, bookings, staff, expenses, and business reports — all from a phone or tablet.",
    accent: "from-[#7C3AED] to-[#4F7FFF]",
    screenshots: [
      "/products/parlour-management-system/1.jpeg",
      "/products/parlour-management-system/2.jpeg",
      "/products/parlour-management-system/3.jpeg",
      "/products/parlour-management-system/4.jpeg",
      "/products/parlour-management-system/5.jpeg",
      "/products/parlour-management-system/6.jpeg",
      "/products/parlour-management-system/7.jpeg",
      "/products/parlour-management-system/8.jpeg",
    ],
    features: [
      "Smart Client Alerts",
      "WhatsApp Integration",
      "Live Profit Tracking",
      "Appointment Scheduling and booking",
      "Service reminder detection",
      "Daily, weekly & monthly reports",
    ],
    modules: [
      { title: "Billing", desc: "Full billing with rate card, staff selection, discount, payment type, partial payment tracking, bill sharing on WhatsApp, and bill editing." },
      { title: "Dashboard", desc: "Sales overview (today / week / month), net profit, 6-month chart, staff-wise breakdown, pending payments list, and payment type summary." },
      { title: "Bookings", desc: "Day and week calendar view for client appointments with service selection, status tracking, and one-tap billing when a booking is marked done." },
      { title: "Rate Card Editor", desc: "Full editable Glampower service menu across 11 categories with prices, variants, and per-service reminder intervals — all changeable by the admin anytime." },
    ],
  },
  {
    slug: "mep-project-management",
    name: "MEP Project Management System",
    tagline: "Mechanical, electrical & plumbing projects — under control.",
    description:
      "Purpose-built project management for MEP contractors: site progress tracking, material requests, manpower allocation, drawings, and client billing in one coordinated system.",
    accent: "from-[#0E7490] to-[#10B981]",
    status: "in-progress",
    screenshots: [
      "/products/mep-project-management/1.png",
      "/products/mep-project-management/2.png",
      "/products/mep-project-management/3.png",
    ],
    features: [
      "Project & site progress tracking",
      "Material requests & approvals",
      "Manpower & task allocation",
      "Drawing & document management",
      "Client billing & payment stages",
      "Daily site reports with photos",
    ],
    modules: [
      { title: "Projects", desc: "Milestones, phases, and completion tracking." },
      { title: "Materials", desc: "Request, approve, and track site materials." },
      { title: "Workforce", desc: "Assign teams and track daily manpower." },
      { title: "Billing", desc: "Stage-wise invoicing tied to progress." },
    ],
  },
];

// The four service divisions — Spereon's core offering. Each has its own page
// at /services/<slug>.
export type Division = {
  slug: string;
  number: string;
  icon: "Megaphone" | "CodeXml" | "Layers" | "ChartColumn";
  title: string;
  /** Optional headline used on the card and division page instead of the title. */
  heading?: string;
  description: string;
  services: string[];
  /** A specialised service to call out prominently (must also be in `services`). */
  specialty?: string;
  cta: string;
};

export const divisions: Division[] = [
  {
    slug: "digital-marketing",
    number: "01",
    icon: "Megaphone",
    title: "Digital Marketing",
    heading: "Make Your Brand Stand Out.",
    description:
      "We help businesses build their online presence, reach the right audience, and turn digital engagement into meaningful business growth.",
    services: [
      "Social Media Marketing",
      "Performance Marketing",
      "SEO & Content Strategy",
      "Banquet & Hospitality Marketing",
    ],
    specialty: "Banquet & Hospitality Marketing",
    cta: "Explore Digital Marketing",
  },
  {
    slug: "software-development",
    number: "02",
    icon: "CodeXml",
    title: "Software Development",
    heading: "Technology Built to Simplify Business.",
    description:
      "We build practical software products designed to simplify business operations, improve efficiency and solve everyday business challenges.",
    // Only categories our own products cover (StaffTrack, GlamPower).
    // Spereon builds its own products — it does not take on custom,
    // client-specific development work.
    services: [
      "Business Management Software",
      "HRMS & Workforce Management",
      "Industry-Specific Software Products",
    ],
    cta: "Explore Our Software",
  },
  {
    slug: "saas-subscriptions",
    number: "03",
    icon: "Layers",
    title: "SaaS Subscriptions",
    description:
      "Access powerful business tools without the complexity of building everything from scratch. Ready-to-use solutions designed to simplify business operations.",
    services: [
      "HRMS Solutions",
      "Business Management Systems",
      "Subscription-based Software",
      "Cloud Applications",
    ],
    cta: "Explore Products",
  },
  {
    slug: "market-research",
    number: "04",
    icon: "ChartColumn",
    title: "Market Research",
    description:
      "Make smarter business decisions with research-driven insights into your market, competitors, and customers.",
    services: [
      "Competitor Analysis",
      "Market Analysis",
      "Customer Research",
      "Business Intelligence",
    ],
    cta: "Explore Research",
  },
];

// Products showcased inside the Software Development division. Screenshots and
// accent colours come from the matching entry in `products` (by slug).
export const featuredProducts = [
  {
    slug: "stafftrack-hrms",
    name: "StaffTrack",
    category: "HRMS / Workforce Management",
    description:
      "Workforce and employee management solution.",
    features: [
      "GPS-based attendance",
      "Selfie-based check-in",
      "Employee management",
      "Attendance tracking",
      "Workforce monitoring",
    ],
  },
  {
    slug: "parlour-management-system",
    name: "GlamPower",
    category: "Salon Management Software",
    description:
      "Salon management solution.",
    features: [
      "Appointment management",
      "Customer management",
      "Billing and expenses",
      "Business management",
    ],
  },
];

export const whyChoose = [
  {
    icon: "UsersRound",
    title: "Experienced Development Team",
    desc: "Engineers who have shipped SaaS, ERP, and mobile products end-to-end across industries.",
  },
  {
    icon: "Sparkles",
    title: "Modern Technologies",
    desc: "React, Next.js, Node.js, and cloud-native tooling — no legacy stacks, no shortcuts.",
  },
  {
    icon: "Zap",
    title: "Fast Delivery",
    desc: "Agile sprints with working software every week, not surprises at the end.",
  },
  {
    icon: "ShieldCheck",
    title: "Secure Architecture",
    desc: "Security reviews, encrypted data, and access control designed in from day one.",
  },
  {
    icon: "TrendingUp",
    title: "Scalable Systems",
    desc: "Architecture that handles your growth — from first customer to enterprise scale.",
  },
  {
    icon: "Headset",
    title: "Dedicated Support",
    desc: "A real team on call after launch — monitoring, fixes, and continuous improvement.",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    desc: "We learn your business, users, and goals — and define what success looks like.",
  },
  {
    step: "02",
    title: "Planning",
    desc: "Scope, milestones, architecture, and a transparent timeline you can hold us to.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    desc: "Wireframes to polished, interactive prototypes — validated before a line of code.",
  },
  {
    step: "04",
    title: "Development",
    desc: "Agile sprints with weekly demos, clean code, and continuous integration.",
  },
  {
    step: "05",
    title: "Testing",
    desc: "Automated and manual QA across devices, browsers, and edge cases.",
  },
  {
    step: "06",
    title: "Deployment",
    desc: "Zero-downtime launches on secure, monitored cloud infrastructure.",
  },
  {
    step: "07",
    title: "Ongoing Support",
    desc: "Monitoring, maintenance, and a roadmap of improvements after launch.",
  },
];

export const techStack = [
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Firebase",
  "Docker",
  "AWS",
  "Azure",
  "TypeScript",
  "Python",
  "FastAPI",
  "GitHub",
];

export const stats = [
  { value: 4, suffix: "", label: "Core Service Areas" },
  { value: 3, suffix: "", label: "Flagship Products" },
  { value: 7, suffix: "", label: "Step Delivery Process" },
  { value: 100, suffix: "%", label: "Code Ownership for Clients" },
];

export const testimonials = [
  {
    quote:
      "Spereon rebuilt our entire HR process into one app. Payroll that took three days now takes twenty minutes, and our team actually enjoys using it.",
    name: "Rajesh Kumar",
    role: "Operations Director, Manufacturing Group",
  },
  {
    quote:
      "They understood our business before writing any code. The ERP they delivered fits our workflow perfectly — and they were always one message away.",
    name: "Priya Sharma",
    role: "Founder, Retail Chain",
  },
  {
    quote:
      "From design to deployment, the quality felt like working with a much larger firm. Our SaaS launched on time and has scaled without a single hiccup.",
    name: "Ahmed Al-Farsi",
    role: "CEO, Logistics Startup",
  },
  {
    quote:
      "The mobile app they built handles thousands of daily check-ins flawlessly. Their support after launch is what makes them a long-term partner.",
    name: "Sneha Patil",
    role: "HR Head, Services Company",
  },
];

export const faqs = [
  {
    q: "How long does development take?",
    a: "It depends on scope: a focused MVP typically takes 4–8 weeks, while a full product platform runs 3–6 months. After discovery, we give you a milestone-based timeline with weekly demos, so you always know exactly where the project stands.",
  },
  {
    q: "Do you build custom software?",
    a: "Yes — custom software is our core business. We build tailor-made web applications, mobile apps, ERP and HRMS systems, and automation tools designed around your exact workflows, integrated with the tools you already use.",
  },
  {
    q: "Can you maintain existing software?",
    a: "Absolutely. We take over and maintain systems built by other teams — starting with a code and infrastructure audit, then providing monitoring, bug fixes, security updates, and a roadmap of improvements under a support plan.",
  },
  {
    q: "Do you provide cloud deployment?",
    a: "Yes. We deploy and manage applications on AWS, Azure, and other cloud platforms — with CI/CD pipelines, containerization, automated backups, monitoring, and cost optimization included.",
  },
  {
    q: "Can startups work with you?",
    a: "Definitely. We love working with startups — from validating ideas and building MVPs quickly, to scaling the product as you grow. We offer startup-friendly engagement models and can grow the system alongside your funding stages.",
  },
];

export const trustedBy = [
  "TechNova",
  "BuildCorp",
  "MediServe",
  "RetailHub",
  "LogiFleet",
  "EduSpark",
  "FinEdge",
  "AgroLink",
];

export const jobs = [
  {
    title: "Full-Stack Developer (React / Node.js)",
    type: "Full-time",
    location: "Remote / Hybrid",
    desc: "Build SaaS products and custom platforms end-to-end with React, Next.js, and Node.js.",
  },
  {
    title: "React Native Developer",
    type: "Full-time",
    location: "Remote / Hybrid",
    desc: "Ship polished cross-platform mobile apps used daily by thousands of employees.",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time",
    location: "Remote",
    desc: "Design intuitive interfaces and design systems for SaaS, ERP, and mobile products.",
  },
  {
    title: "Business Development Executive",
    type: "Full-time",
    location: "On-site",
    desc: "Help businesses discover how custom software can transform their operations.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-custom-hrms-beats-spreadsheets",
    title: "Why a Custom HRMS Beats Spreadsheets Every Time",
    excerpt:
      "Spreadsheets got your HR this far — but attendance errors, payroll delays, and compliance risks grow with your team. Here's when it's time to switch.",
    date: "2026-06-18",
    category: "HRMS",
    readTime: "5 min read",
    content: [
      "Every growing company hits the same wall: the spreadsheet that ran HR at 10 employees becomes a liability at 50. Attendance is disputed, leave balances drift out of sync, and payroll becomes a monthly fire drill.",
      "A purpose-built HRMS replaces that fragility with a single source of truth. Geolocation check-ins remove attendance disputes. Leave policies enforce themselves. Payroll runs from real data instead of copy-pasted cells.",
      "The switch pays for itself fastest in payroll hours saved and compliance risk avoided — most of our clients recover the investment within the first year.",
    ],
  },
  {
    slug: "mvp-in-8-weeks",
    title: "How We Ship Production-Ready MVPs in 8 Weeks",
    excerpt:
      "Speed doesn't have to mean shortcuts. Our sprint structure, scope discipline, and weekly demos keep MVPs fast and solid.",
    date: "2026-05-30",
    category: "Process",
    readTime: "4 min read",
    content: [
      "The biggest MVP killer isn't technology — it's scope. Our discovery workshop ruthlessly separates 'must validate' from 'nice to have', producing a build plan measured in weeks.",
      "From there, weekly sprints each end with a working demo. Stakeholders see real software every Friday, so course corrections happen in days rather than months.",
      "By week eight you have a deployed, monitored product with real users — and a data-informed roadmap for what to build next.",
    ],
  },
];

export const siteConfig = {
  name: "Spereon.codes",
  email: "info@spereon.codes",
  phone: "+91 8432333377",
  address: "Pune, Maharashtra, India",
  social: {
    linkedin: "https://linkedin.com/company/spereon",
    twitter: "https://twitter.com/spereoncodes",
    instagram: "https://www.instagram.com/spereon.codes?igsh=MWR2cDY2eDN4dGs4dw%3D%3D&utm_source=qr",
    facebook: "https://www.facebook.com/share/1DH8tGCVhb/?mibextid=wwXIfr",
  },
};
