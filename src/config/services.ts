import type {
  FaqItem,
  PricingTier,
  ProcessStep,
  RelatedServiceItem,
  ServiceFeatureCard,
  TestimonialItem,
} from "@/types/content";

/* ═══════════════════════════════════════════════════
   HOMEPAGE — CUSTOM WEBSITE DESIGN
   ═══════════════════════════════════════════════════ */

export const HOME_TRUST_HIGHLIGHTS = [
  "SEO Optimized",
  "Mobile-First Design",
  "Fast Delivery",
  "Unlimited Revisions",
  "30-Day Support",
] as const;

export const HOME_SERVICES: ServiceFeatureCard[] = [
  {
    icon: "🎨",
    title: "Custom Small Business Website Design",
    description:
      "No templates, no shortcuts. Every small business website is uniquely designed to match your brand identity, engage your target audience, and convert visitors into paying customers.",
  },
  {
    icon: "🔍",
    title: "SEO Optimized Web Development",
    description:
      "Built from the ground up with technical and on-page SEO — fast page speed, semantic heading structure, clean metadata, and valid schema markup so your business ranks on Google locally and globally.",
  },
  {
    icon: "📱",
    title: "Mobile-Friendly Responsive Design",
    description:
      "Over 60% of global web traffic comes from mobile devices. Every website we build is mobile-first, ensuring it loads fast and looks professional on smartphones, tablets, and desktops worldwide.",
  },
  {
    icon: "📞",
    title: "Lead Generation & Contact Setup",
    description:
      "Strategic contact forms, inquiry pages, Google Maps integration, and high-converting calls to action — designed to turn website visitors into real leads and booked clients.",
  },
  {
    icon: "🔄",
    title: "Small Business Website Redesign",
    description:
      "Is your current website outdated, slow, or underperforming in search? We transform it into a modern, high-speed platform that reflects your brand and drives measurable growth.",
  },
  {
    icon: "🛡️",
    title: "30-Day Post-Launch Support",
    description:
      "We don't disappear after delivery. Get 30 days of dedicated post-launch support across time zones to keep your website secure, fast, updated, and performing at its best.",
  },
];

export const HOME_INDUSTRIES: ServiceFeatureCard[] = [
  {
    icon: "🧑‍💼",
    title: "Coaches & Consultants",
    description:
      "Build authority and attract premium clients with a professional website that showcases your expertise.",
  },
  {
    icon: "🏪",
    title: "Local Shops",
    description:
      "Get found by nearby customers searching online with an SEO optimized local business website.",
  },
  {
    icon: "🔧",
    title: "Service Providers",
    description:
      "Plumbers, electricians, cleaners — turn your website into your best-performing lead generation tool.",
  },
  {
    icon: "🎨",
    title: "Creative Entrepreneurs",
    description:
      "Photographers, designers, artists — showcase your portfolio beautifully and book more clients online.",
  },
  {
    icon: "🏥",
    title: "Health & Wellness",
    description:
      "Therapists, fitness coaches, nutritionists — grow your practice with a trustworthy, client-attracting website.",
  },
  {
    icon: "🍽️",
    title: "Restaurants & Cafés",
    description:
      "Showcase your menu, hours, and location with a website that drives foot traffic and online bookings.",
  },
];

export const HOME_PROCESS: ProcessStep[] = [
  {
    number: "01",
    icon: "💬",
    title: "Share your business goals",
    description:
      "Tell us your business name, services, brand colors, and target customers. We map out a custom website design strategy built specifically for your small business.",
  },
  {
    number: "02",
    icon: "🖥️",
    title: "Review your design concept",
    description:
      "Receive a full design mockup within 2–3 business days. Request any changes — unlimited revisions are included until you're completely satisfied with every detail.",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Launch with confidence",
    description:
      "We build your SEO optimized, mobile-friendly small business website and deliver it ready to go live — with 30 days of post-launch support included in every package.",
  },
];

export const HOME_FEATURES: ServiceFeatureCard[] = [
  {
    icon: "⚡",
    title: "Fast-Loading Websites (Core Web Vitals Ready)",
    description:
      "Page speed is a Google ranking factor. Every small business website we build is optimized for sub-2-second load times on global CDNs, directly improving your SEO and user experience.",
  },
  {
    icon: "🔍",
    title: "SEO Optimized from Day One",
    description:
      "Technical SEO, meta descriptions, clean schema markup, keyword-rich content, and international-ready URL structures — built in from the start so search engines can rank your business worldwide.",
  },
  {
    icon: "🔒",
    title: "Secure, Reliable & Always Online",
    description:
      "HTTPS/HSTS security headers, spam-protected contact forms, and best-practice development standards — protecting your website and the trust of every global visitor.",
  },
  {
    icon: "♾️",
    title: "Unlimited Revisions — No Limits, No Extras",
    description:
      "We work until every detail is exactly how you envisioned it. No extra charges, no revision caps — your 100% satisfaction is our only measure of success.",
  },
];

export const HOME_PRICING: PricingTier[] = [
  {
    name: "Starter",
    subtitle: "Perfect for new small businesses · One-time payment",
    priceDisplay: "19",
    priceNumeric: "19",
    billingCycle: "once",
    badge: "Best Value · One-Time",
    schemaDescription:
      "Affordable custom website up to 3 pages for $19 USD one-time — SEO optimized, mobile-first, contact form, unlimited revisions, 2–3 day fast delivery, no monthly builder fees",
    features: [
      "Custom small business website design (up to 3 pages)",
      "SEO optimized page structure & clean metadata",
      "Mobile-friendly responsive design",
      "Contact form & social media links",
      "Unlimited revisions until 100% satisfied",
      "2–3 day fast delivery · Zero monthly fees",
    ],
    ctaLabel: "Start for $19 →",
    ctaHref: "/contact?plan=starter-19",
  },
  {
    name: "Premium",
    subtitle: "Full website for growing businesses · One-time",
    priceDisplay: "249",
    priceNumeric: "249",
    billingCycle: "once",
    featured: true,
    badge: "Most Popular",
    schemaDescription:
      "Full custom website (unlimited pages), advanced SEO, blog setup, lead generation, Google Maps, 30-day support, unlimited revisions",
    features: [
      "Full custom website design (unlimited pages)",
      "Advanced on-page SEO + blog setup",
      "Contact forms & lead capture setup",
      "Google Maps, global & local SEO setup",
      "Call-to-action optimization",
      "Unlimited revisions",
      "30-day post-launch support",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=premium-249",
  },
  {
    name: "Enterprise",
    subtitle: "For established brands scaling globally",
    priceDisplay: "Custom",
    features: [
      "Everything in Premium",
      "Multi-region & multi-location architecture",
      "Custom integrations & APIs",
      "International & technical SEO strategy",
      "Priority fast delivery",
      "Dedicated account manager",
    ],
    ctaLabel: "Get a Quote →",
    ctaHref: "/contact?plan=enterprise",
  },
];

export const HOME_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "PixelCraftStudios turned our outdated website into a sleek, modern platform that truly represents our brand. The custom small business website design and SEO optimization made a huge impact on our Google rankings.",
    initials: "RM",
    avatarBg: "var(--gold)",
    name: "Riya Mehra",
    role: "Marketing Lead, Small Business Owner",
  },
  {
    quote:
      "We went from zero online presence to getting weekly inquiries through our new website. The team handled everything — design, SEO, even contact forms. Fast delivery and unlimited revisions made it completely stress-free.",
    initials: "JA",
    avatarBg: "var(--navy-soft)",
    name: "Jordan Allen",
    role: "Local Retail Business Owner",
  },
  {
    quote:
      "Their attention to detail was exceptional. From SEO setup to responsive design, every detail was handled with precision. Our small business website launched on time and exceeded every expectation we had.",
    initials: "NS",
    avatarBg: "#3d6b8e",
    name: "Neha Sharma",
    role: "Service Business Owner",
  },
  {
    quote:
      "We came in with a rough idea and left with a fully functional, beautifully designed website. PixelCraftStudios made the whole custom website design process easy and completely stress-free for my small business.",
    initials: "FK",
    avatarBg: "#4a7c59",
    name: "Fatima Khan",
    role: "Small Business Owner",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What is the best website design service for small businesses?",
    answer:
      "The best small business website design service combines custom design (not templates), SEO optimization, mobile responsiveness, and ongoing support — all at an affordable price. PixelCraftStudios offers all of this starting at $19, with unlimited revisions and fast 2–3 day delivery, making it one of the most trusted choices for small business owners worldwide.",
  },
  {
    question: "How much does a small business website cost?",
    answer:
      "Our small business website packages start at $19 for the Starter plan (up to 3 custom pages, SEO optimized, mobile-friendly, unlimited revisions) and $249 for the Premium plan (unlimited pages, blog, local SEO, lead generation setup, 30-day support). Enterprise pricing is custom — message us for a free quote based on your specific needs.",
  },
  {
    question: "How long does it take to build a small business website?",
    answer:
      "You'll receive your initial design concept within 2–3 business days of sharing your details. Full project completion typically takes 3–6 weeks depending on the size and complexity of the website — with unlimited revisions throughout the entire process.",
  },
  {
    question: "Will my small business website rank on Google?",
    answer:
      "Every website we build is SEO optimized from day one — including proper heading structure (H1–H3), keyword-rich content, meta descriptions, image alt tags, schema markup, fast page speed, and mobile responsiveness. These are the foundational factors Google uses to rank websites.",
  },
  {
    question: "Do I need a website if I already have a social media page?",
    answer:
      "Yes — your social media page and your website serve very different purposes. Social media builds community; your website builds credibility and captures leads from Google search. Your website is your owned, permanent digital home where customers go to research, trust, and contact your business.",
  },
  {
    question: 'What does "unlimited revisions" actually mean?',
    answer:
      "Unlimited revisions means we keep refining your small business website until every detail looks and works exactly as you envisioned — with no extra charges and no limit on the number of change requests. Your 100% satisfaction is our guarantee before we consider the project complete.",
  },
  {
    question: "Do you offer website support after launch?",
    answer:
      "Yes. Our Premium and Enterprise packages include 30 days of dedicated post-launch support — keeping your website secure, updated, and optimized. Ongoing maintenance plans are available after the initial support period ends.",
  },
  {
    question: "Do you work with international clients outside the United States?",
    answer:
      "Yes — PixelCraftStudios is a fully remote global web design and SEO agency serving businesses across the United States, United Kingdom, Canada, Australia, Europe, Asia-Pacific, and worldwide. We communicate asynchronously and across time zones with transparent USD pricing and 24-hour response times.",
  },
];

export const HOME_RELATED_SERVICES: RelatedServiceItem[] = [
  {
    icon: "📈",
    title: "SEO Service",
    description:
      "Rank higher on Google and get found by local and global buyers. Our technical, local, and international SEO service drives consistent organic traffic — without paying for ads.",
    href: "/seo-service",
    ctaLabel: "Learn more →",
  },
  {
    icon: "📣",
    title: "Digital Marketing",
    description:
      "Reach more customers with targeted digital marketing strategies — social media management, Google & Meta paid ads, email campaigns, and content marketing tailored to your goals.",
    href: "/digital-marketing",
    ctaLabel: "Learn more →",
  },
  {
    icon: "📲",
    title: "Mobile App Development",
    description:
      "Take your business to the next level with a custom mobile app. From booking systems to client portals, we build fast, user-friendly apps for iOS and Android that keep customers coming back.",
    href: "/mobile-app-development",
    ctaLabel: "Learn more →",
  },
];

/* ═══════════════════════════════════════════════════
   SEO SERVICE PAGE (/seo-service)
   ═══════════════════════════════════════════════════ */

export const SEO_TRUST_HIGHLIGHTS = [
  "Keyword Research",
  "On-Page Optimization",
  "Global & Local SEO",
  "Monthly Reports",
  "Competitor Analysis",
] as const;

export const SEO_SERVICES: ServiceFeatureCard[] = [
  {
    icon: "🔑",
    title: "Global & Local Keyword Strategy",
    description:
      "We identify the exact commercial and informational search terms your buyers use on Google across local cities or international English markets — prioritizing high-intent revenue keywords.",
  },
  {
    icon: "📄",
    title: "On-Page & AI Search (GEO) Optimization",
    description:
      "Title tags, meta descriptions, semantic headings, internal linking, entity signals, and direct-answer structure — fine-tuned for Google Search, Bing, and AI Overviews.",
  },
  {
    icon: "🌍",
    title: "International & Local SEO",
    description:
      "Capture nearby buyers via Google Business Profile and local citations — or expand worldwide with clean hreflang architecture, multi-region targeting, and global authority building.",
  },
  {
    icon: "⚙️",
    title: "Technical SEO Audit & Fixes",
    description:
      "Core Web Vitals, crawlability, XML sitemaps, canonical hygiene, valid JSON-LD schema markup, redirect chains, and mobile usability — we eliminate every technical ceiling holding rankings back.",
  },
  {
    icon: "✍️",
    title: "SEO Content & Pillar Guides",
    description:
      "Authoritative, E-E-A-T aligned blog posts, service pages, and topic clusters written to rank organically across borders and convert readers into qualified inquiries.",
  },
  {
    icon: "📊",
    title: "Transparent Monthly Analytics",
    description:
      "Clear, jargon-free monthly reports covering global & country-level keyword rankings, Search Console impressions, organic traffic growth, and lead attribution.",
  },
];

export const SEO_PROCESS: ProcessStep[] = [
  {
    number: "01",
    icon: "🔍",
    title: "SEO Audit",
    description:
      "We audit your current website, analyze competitors, and identify your biggest ranking opportunities — completely free.",
  },
  {
    number: "02",
    icon: "🗺️",
    title: "Strategy & Keywords",
    description:
      "We build a custom SEO roadmap targeting the exact keywords your target customers search for, prioritized by impact.",
  },
  {
    number: "03",
    icon: "🛠️",
    title: "Implementation",
    description:
      "We execute on-page optimization, technical fixes, global & local SEO setup, and content — everything Google needs to rank your business higher.",
  },
  {
    number: "04",
    icon: "📈",
    title: "Track & Grow",
    description:
      "Monthly reports track your keyword rankings and traffic growth. We continuously refine strategy to compound your results over time.",
  },
];

export const SEO_FEATURES: ServiceFeatureCard[] = [
  {
    icon: "🎯",
    title: "Tailored Strategy, Not Generic Templates",
    description:
      "Every SEO roadmap is built around your specific industry, competitive SERP landscape, and target markets — local, national, or international.",
  },
  {
    icon: "🏆",
    title: "Local & International SEO Expertise",
    description:
      "Whether you want to own local Google Maps results or rank globally across the US, UK, Canada, Australia, and Europe, we engineer the right crawl and content architecture.",
  },
  {
    icon: "📋",
    title: "Transparent Monthly Reporting",
    description:
      "No black-box mystery. Every month you receive a clear report showing ranking improvements, traffic growth, and exactly what we shipped.",
  },
  {
    icon: "💰",
    title: "Affordable Pricing, No Long Contracts",
    description:
      "SEO plans built for small business budgets. No 12-month lock-ins — stay because you see measurable organic growth, not because of a contract.",
  },
];

export const SEO_PRICING: PricingTier[] = [
  {
    name: "Local SEO",
    subtitle: "For businesses targeting one local area",
    priceDisplay: "149",
    priceNumeric: "149",
    billingCycle: "monthly",
    schemaDescription:
      "Google Business Profile optimization, 10 target keywords, on-page SEO for 5 pages, local citation building, monthly ranking report",
    features: [
      "Google Business Profile optimization",
      "10 target keywords",
      "On-page SEO for 5 pages",
      "Local citation building",
      "Monthly ranking report",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=seo-local",
  },
  {
    name: "Growth SEO",
    subtitle: "For businesses scaling nationally or globally",
    priceDisplay: "299",
    priceNumeric: "299",
    billingCycle: "monthly",
    featured: true,
    badge: "Most Popular",
    schemaDescription:
      "Everything in Local SEO plus 30 keywords, full-site on-page and international SEO, 2 SEO blog posts/month, technical SEO audit & fixes, competitor tracking",
    features: [
      "Everything in Local SEO",
      "30 target keywords",
      "Full site on-page & international SEO",
      "2 SEO blog posts/month",
      "Technical SEO audit & fixes",
      "Competitor keyword tracking",
      "Detailed monthly report",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=seo-growth",
  },
  {
    name: "Authority SEO",
    subtitle: "For competitive global markets & industries",
    priceDisplay: "Custom",
    features: [
      "Everything in Growth SEO",
      "Unlimited keyword targeting",
      "4+ SEO blog posts/month",
      "White-hat link building campaign",
      "Dedicated SEO strategist",
      "Weekly performance updates",
    ],
    ctaLabel: "Get a Quote →",
    ctaHref: "/contact?plan=seo-authority",
  },
];

export const SEO_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Within 3 months of starting SEO with PixelCraftStudios, our website traffic tripled and we started ranking #1 for our main local keywords. We now get 15–20 new inquiries a week purely from Google.",
    initials: "SM",
    avatarBg: "var(--gold)",
    name: "Sam Mitchell",
    role: "Plumbing Business Owner",
  },
  {
    quote:
      "I used to rely entirely on referrals. After 6 months of SEO service, my website now generates more leads than all my referrals combined. The monthly reports show exactly what's working.",
    initials: "LC",
    avatarBg: "var(--navy-soft)",
    name: "Laura Chen",
    role: "Business Coach",
  },
  {
    quote:
      "The local SEO work was a game changer. We now show up in the Google Maps pack for almost every search in our area. Foot traffic increased by 40% in four months.",
    initials: "DK",
    avatarBg: "#4a7c59",
    name: "David Kim",
    role: "Café Owner",
  },
];

export const SEO_FAQS: FaqItem[] = [
  {
    question: "How long does SEO take to show results for a small business?",
    answer:
      "Most small businesses begin to see meaningful ranking improvements within 60–90 days. Significant traffic growth typically occurs between months 3–6. SEO is a long-term investment — results compound over time and continue growing even after the initial work is done.",
  },
  {
    question: "What is local SEO and does my small business need it?",
    answer:
      'Local SEO focuses on ranking your business for location-based searches — like "plumber near me" or "coffee shop in [city]". If your small business serves a specific geographic area, local SEO is essential. It helps you appear in Google Maps, local pack results, and location-specific search queries where buyers are ready to act immediately.',
  },
  {
    question: "How much does SEO cost for a small business?",
    answer:
      "Our small business SEO plans start at $149/month for local SEO and $299/month for full growth SEO. These are monthly rolling plans — no long-term contracts required. Pricing is transparent with no hidden fees.",
  },
  {
    question: "Is SEO better than paid ads for small businesses?",
    answer:
      "Both have their place, but SEO provides compounding long-term value. Paid ads stop generating traffic the moment you stop paying. SEO builds organic rankings that continue driving free traffic for months and years. For most small businesses, SEO delivers a higher ROI over 6–12 months compared to ongoing ad spend.",
  },
  {
    question: "Can you rank websites globally across multiple countries?",
    answer:
      "Yes. Beyond local SEO, we specialize in technical and international SEO — removing geo-lock conflicts, configuring hreflang and canonical architecture, optimizing Core Web Vitals for global edge delivery, and building entity authority so your business ranks across the US, UK, Canada, Australia, Europe, and worldwide.",
  },
];

/* ═══════════════════════════════════════════════════
   DIGITAL MARKETING PAGE (/digital-marketing)
   ═══════════════════════════════════════════════════ */

export const MARKETING_TRUST_HIGHLIGHTS = [
  "Social Media",
  "Google Ads",
  "Facebook & Instagram Ads",
  "Email Marketing",
  "Content Strategy",
] as const;

export const MARKETING_SERVICES: ServiceFeatureCard[] = [
  {
    icon: "📱",
    title: "Social Media Management",
    description:
      "Consistent, on-brand social media content for Facebook, Instagram, and LinkedIn — including post creation, scheduling, community engagement, and monthly performance reporting for your growing business.",
  },
  {
    icon: "🎯",
    title: "Paid Ads (Google & Meta)",
    description:
      "Data-driven paid advertising campaigns on Google Search and Meta (Facebook & Instagram) — targeting high-intent local or international buyers to maximize return on ad spend.",
  },
  {
    icon: "📧",
    title: "Email Marketing Campaigns",
    description:
      "Build and nurture your subscriber list with automated sequences, promotional campaigns, and newsletters that keep your brand top-of-mind and drive repeat customers globally.",
  },
  {
    icon: "✍️",
    title: "Content Marketing Strategy",
    description:
      "Authoritative blog posts, guides, and social assets designed to educate buyers, strengthen search authority, and drive compounding organic traffic over time.",
  },
  {
    icon: "🔁",
    title: "Retargeting Campaigns",
    description:
      "Re-engage website visitors who didn't convert on their first visit with strategic retargeting ads on Google and Meta — recapturing warm leads and converting them into paying clients.",
  },
  {
    icon: "📊",
    title: "Analytics & Performance Reports",
    description:
      "Monthly attribution reports showing clicks, leads, conversions, ROAS, and cost per acquisition — so you always know exactly what your marketing budget delivers.",
  },
];

export const MARKETING_PROCESS: ProcessStep[] = [
  {
    number: "01",
    icon: "🎯",
    title: "Discovery & Strategy",
    description:
      "We learn your business goals, target customers, and competitive landscape — then build a custom digital marketing strategy designed specifically for your business.",
  },
  {
    number: "02",
    icon: "🚀",
    title: "Launch Campaigns",
    description:
      "We set up and launch all agreed campaigns — social media, ads, email — with compelling creative and precise audience targeting to start generating leads fast.",
  },
  {
    number: "03",
    icon: "⚙️",
    title: "Optimize & Scale",
    description:
      "We continuously monitor performance, A/B test creatives, and optimize targeting to improve results and lower your cost per lead every month.",
  },
  {
    number: "04",
    icon: "📈",
    title: "Report & Grow",
    description:
      "Monthly reports show you exactly what's working and what's next — keeping your digital marketing strategy aligned with your growing business goals.",
  },
];

export const MARKETING_FEATURES: ServiceFeatureCard[] = [
  {
    icon: "💡",
    title: "Strategy Before Spending",
    description:
      "We build your marketing strategy before spending a single dollar on ads — ensuring every campaign has a clear goal, audience, and measurable ROI.",
  },
  {
    icon: "💰",
    title: "Small Business Budget-Friendly",
    description:
      "We maximize every dollar of your marketing budget — from $500/month ad spends to $5,000+, our strategies deliver measurable results locally and globally.",
  },
  {
    icon: "🔗",
    title: "Omnichannel Integration",
    description:
      "Your social media, paid ads, email, and content work together as one unified system — not isolated campaigns that don't reinforce each other.",
  },
  {
    icon: "📋",
    title: "Clear, Honest Reporting",
    description:
      "No vanity metrics. Monthly reports focus on what matters: leads generated, revenue driven, and cost per acquisition for your business.",
  },
];

export const MARKETING_PRICING: PricingTier[] = [
  {
    name: "Starter",
    subtitle: "For businesses new to digital marketing",
    priceDisplay: "199",
    priceNumeric: "199",
    billingCycle: "monthly",
    schemaDescription:
      "Social media management on 2 platforms, 12 posts/month, monthly email newsletter, basic performance report, brand voice & content strategy",
    features: [
      "Social media management (2 platforms)",
      "12 posts per month",
      "Monthly email newsletter",
      "Basic performance report",
      "Brand voice & content strategy",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=marketing-starter",
  },
  {
    name: "Growth",
    subtitle: "For businesses ready to accelerate",
    priceDisplay: "449",
    priceNumeric: "449",
    billingCycle: "monthly",
    featured: true,
    badge: "Most Popular",
    schemaDescription:
      "Everything in Starter plus paid ads management (Google or Meta), ad creative & copywriting, email automation sequences, retargeting campaigns, 2 blog posts/month, detailed monthly ROI report",
    features: [
      "Everything in Starter",
      "Paid ads management (Google or Meta)",
      "Ad creative & copywriting",
      "Email automation sequences",
      "Retargeting campaigns",
      "2 blog posts per month",
      "Detailed monthly ROI report",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=marketing-growth",
  },
  {
    name: "Pro",
    subtitle: "Full-funnel marketing for global growth",
    priceDisplay: "Custom",
    features: [
      "Everything in Growth",
      "Multi-platform & international paid ads",
      "Full funnel strategy & automation",
      "Influencer & partnership marketing",
      "Dedicated marketing manager",
      "Weekly strategy calls",
    ],
    ctaLabel: "Get a Quote →",
    ctaHref: "/contact?plan=marketing-pro",
  },
];

export const MARKETING_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Our Facebook ads went from burning money to generating a 6× ROAS in just 60 days. The team really understood our target customer and the creative they produced was spot-on.",
    initials: "AW",
    avatarBg: "var(--gold)",
    name: "Anna Wright",
    role: "Fitness Studio Owner",
  },
  {
    quote:
      "The social media management alone transformed how our brand looks online. We went from 300 followers to 4,200 in 4 months — and those followers actually convert into paying clients.",
    initials: "RB",
    avatarBg: "var(--navy-soft)",
    name: "Ryan Bautista",
    role: "Interior Design Studio",
  },
  {
    quote:
      "Email marketing was something I kept putting off. PixelCraftStudios set up our entire automation in the first month and now we earn an extra $3,000+ per month from email alone.",
    initials: "TM",
    avatarBg: "#4a7c59",
    name: "Tanya Moore",
    role: "Online Boutique Owner",
  },
];

export const MARKETING_FAQS: FaqItem[] = [
  {
    question: "What is the best digital marketing strategy for a small business?",
    answer:
      "The best digital marketing strategy for a small business combines SEO for long-term organic traffic, social media for brand awareness and engagement, and paid ads for immediate lead generation — all supported by email marketing to nurture and retain customers. The exact mix depends on your industry, target audience, and budget.",
  },
  {
    question: "How much should a small business spend on digital marketing?",
    answer:
      "Most small businesses should allocate 5–10% of their gross revenue to marketing. For businesses looking to grow aggressively, 10–15% is recommended. Our plans start at $199/month for management, with ad spend budgets we help you determine based on your goals and competitive landscape.",
  },
  {
    question: "How quickly can digital marketing generate leads for my small business?",
    answer:
      "Paid ads can generate leads within the first 7–14 days of launching. Social media and email marketing typically show meaningful engagement within 30 days. Content marketing and SEO take 60–90 days for initial results but deliver compounding long-term growth.",
  },
  {
    question: "Do I need both SEO and digital marketing for my small business?",
    answer:
      "They complement each other perfectly. Digital marketing (paid ads, social media) generates immediate visibility and leads, while SEO builds long-term organic traffic that doesn't require ongoing ad spend. Together, they create a marketing system that works in the short and long term simultaneously.",
  },
];

/* ═══════════════════════════════════════════════════
   MOBILE APP DEVELOPMENT PAGE (/mobile-app-development)
   ═══════════════════════════════════════════════════ */

export const MOBILE_TRUST_HIGHLIGHTS = [
  "iOS & Android",
  "Custom UI Design",
  "Push Notifications",
  "App Store Submission",
  "30-Day Support",
] as const;

export const MOBILE_SERVICES: ServiceFeatureCard[] = [
  {
    icon: "📅",
    title: "Booking & Appointment Apps",
    description:
      "Let customers book, reschedule, and manage appointments directly from their phone — with automated reminders, calendar sync, and payment integration built in for your business.",
  },
  {
    icon: "👤",
    title: "Client Portal Apps",
    description:
      "Give your clients a branded app to access their account, documents, invoices, progress updates, and direct messaging — elevating your business to a premium service experience.",
  },
  {
    icon: "🎁",
    title: "Loyalty & Rewards Apps",
    description:
      "Digital loyalty programs that reward repeat customers with points, discounts, and exclusive offers — keeping them engaged and coming back to your brand instead of a competitor.",
  },
  {
    icon: "📋",
    title: "Service & Field Management Apps",
    description:
      "For tradespeople, contractors, and service providers — job scheduling, team assignment, customer communications, and invoicing all managed from one simple mobile app.",
  },
  {
    icon: "🍽️",
    title: "Menu & Ordering Apps",
    description:
      "Custom restaurant and café apps with digital menus, online ordering, table reservations, and push notification promotions to increase orders and repeat visits.",
  },
  {
    icon: "🔔",
    title: "Custom Business Apps",
    description:
      "Have a unique idea for your business? We build fully custom iOS and Android apps tailored to your specific workflow, multi-language reach, and business model from the ground up.",
  },
];

export const MOBILE_PROCESS: ProcessStep[] = [
  {
    number: "01",
    icon: "💬",
    title: "Discovery Call",
    description:
      "We understand your business goals, target users, and core app features — then scope the project clearly so there are no surprises in timeline or cost.",
  },
  {
    number: "02",
    icon: "🎨",
    title: "Design & Prototype",
    description:
      "Our designers create the full app UI/UX — every screen, flow, and interaction — with your brand. You review and approve before we write a single line of code.",
  },
  {
    number: "03",
    icon: "⚙️",
    title: "Build & Test",
    description:
      "We develop your app for both iOS and Android, with rigorous testing across devices — ensuring performance, security, and a flawless user experience at launch.",
  },
  {
    number: "04",
    icon: "🚀",
    title: "Launch & Support",
    description:
      "We submit to the App Store and Google Play and handle the entire approval process — then support your app for 30 days post-launch.",
  },
];

export const MOBILE_FEATURES: ServiceFeatureCard[] = [
  {
    icon: "📱",
    title: "iOS & Android — One Price",
    description:
      "We build for both platforms simultaneously, so you reach all your customers without paying double the development cost.",
  },
  {
    icon: "🎨",
    title: "Custom UI Design, Not Templates",
    description:
      "Every app is designed from scratch around your brand — not adapted from a generic template. Your customers will recognize it as uniquely yours.",
  },
  {
    icon: "⚡",
    title: "Fast Performance, Every Time",
    description:
      "We build with modern, optimized code — ensuring your app loads instantly, runs smoothly, and never crashes on your customers' devices.",
  },
  {
    icon: "🛡️",
    title: "App Store Submission Handled",
    description:
      "We manage the complete submission process for both Apple App Store and Google Play — including all requirements, screenshots, and descriptions.",
  },
];

export const MOBILE_PRICING: PricingTier[] = [
  {
    name: "Starter App",
    subtitle: "For simple, focused business apps",
    priceDisplay: "999",
    priceNumeric: "999",
    billingCycle: "once",
    schemaDescription:
      "Up to 5 screens, iOS and Android, custom UI design, push notifications, App Store & Google Play submission, 30-day support",
    features: [
      "iOS & Android app",
      "Up to 5 core screens",
      "Custom UI design",
      "Push notifications",
      "App Store submission",
      "30-day post-launch support",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=app-starter",
  },
  {
    name: "Business App",
    subtitle: "Full-featured app for growing businesses",
    priceDisplay: "2,499",
    priceNumeric: "2499",
    billingCycle: "once",
    featured: true,
    badge: "Most Popular",
    schemaDescription:
      "Up to 15 screens, user accounts, booking or payment integration, admin dashboard, push notifications, iOS and Android launch",
    features: [
      "iOS & Android app",
      "Up to 15 screens",
      "User login & profiles",
      "Booking or payment integration",
      "Push notifications & in-app messaging",
      "Admin dashboard",
      "App Store submission",
      "30-day post-launch support",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "/contact?plan=app-business",
  },
  {
    name: "Enterprise App",
    subtitle: "Complex global apps & custom integrations",
    priceDisplay: "Custom",
    features: [
      "Everything in Business App",
      "Unlimited screens & features",
      "Third-party API integrations",
      "Real-time data & analytics",
      "Multi-language support",
      "Ongoing maintenance plan",
    ],
    ctaLabel: "Get a Quote →",
    ctaHref: "/contact?plan=app-enterprise",
  },
];

export const MOBILE_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Our booking app reduced no-shows by 60% thanks to automated reminders. Customers love how easy it is to book and we save hours every week on manual scheduling.",
    initials: "PL",
    avatarBg: "var(--gold)",
    name: "Priya Lim",
    role: "Wellness Studio Owner",
  },
  {
    quote:
      "Our loyalty app brought back customers who hadn't visited in months. Within 6 weeks of launch, 40% of our app users had redeemed a reward and made a purchase.",
    initials: "MK",
    avatarBg: "var(--navy-soft)",
    name: "Marcus King",
    role: "Café Chain Owner",
  },
  {
    quote:
      "The client portal app made our consultancy look like a major firm. Clients can access their reports, send messages, and sign documents — all from the app. It's been a game changer.",
    initials: "SN",
    avatarBg: "#4a7c59",
    name: "Sarah Nguyen",
    role: "Consulting Firm Owner",
  },
];

export const MOBILE_FAQS: FaqItem[] = [
  {
    question: "How much does it cost to develop a mobile app for a small business?",
    answer:
      "Our small business mobile app packages start at $999 for a Starter App (up to 5 screens, iOS and Android) and $2,499 for a Business App with user accounts, booking or payment integration, and an admin dashboard. Enterprise apps with complex features are priced custom based on scope.",
  },
  {
    question: "How long does it take to build a mobile app for a small business?",
    answer:
      "Starter apps typically take 4–6 weeks from design to App Store submission. Business apps take 6–10 weeks. Enterprise apps with complex integrations can take 3–6 months. We provide a clear timeline before starting your project.",
  },
  {
    question: "Do you build for both iPhone (iOS) and Android?",
    answer:
      "Yes — every app package includes both iOS (iPhone and iPad) and Android development at the same price. We use cross-platform development to build both efficiently, so your small business reaches all customers regardless of their device.",
  },
  {
    question: "Do I need a mobile app if I already have a website?",
    answer:
      "A website and a mobile app serve different purposes. Your website handles discoverability and first impressions. A mobile app provides a direct, ongoing relationship with existing customers — with push notifications, offline access, faster performance, and a home screen presence that keeps your small business top of mind daily.",
  },
];

/* ═══════════════════════════════════════════════════
   AFFORDABLE $19 WEBSITE PAGE (/affordable-website-design)
   ═══════════════════════════════════════════════════ */

export const AFFORDABLE_TRUST_HIGHLIGHTS = [
  "$19 USD One-Time",
  "Up to 3 Custom Pages",
  "Zero Monthly Builder Fees",
  "SEO-Ready & Mobile-First",
  "Unlimited Revisions",
] as const;

export const AFFORDABLE_INCLUDED: ServiceFeatureCard[] = [
  {
    icon: "🎨",
    title: "Up to 3 Custom-Designed Pages",
    description:
      "Typically Home, Services/About, and Contact — styled specifically to your brand colors, fonts, logo, and business positioning. No generic drag-and-drop themes.",
  },
  {
    icon: "🔍",
    title: "Technical & On-Page SEO Built In",
    description:
      "Clean semantic HTML (H1–H3), unique title tags and meta descriptions, descriptive image alt text, Open Graph tags, and crawlable structure ready for Google Search.",
  },
  {
    icon: "📱",
    title: "Mobile-First Responsive Layout",
    description:
      "Engineered to load smoothly and convert visitors on iPhones, Android smartphones, tablets, and desktop screens worldwide.",
  },
  {
    icon: "📩",
    title: "Lead Capture Form & Social Links",
    description:
      "Working contact inquiry form delivered straight to your inbox, paired with clickable email, phone, WhatsApp, or social profile links to capture leads from day one.",
  },
  {
    icon: "⚡",
    title: "Fast-Loading Clean Code",
    description:
      "Built without bloated WordPress plugins or heavy Wix scripts — giving your business sub-2-second load times and strong Core Web Vitals out of the box.",
  },
  {
    icon: "♾️",
    title: "Unlimited Revisions & 2–3 Day Delivery",
    description:
      "Receive your first custom website preview within 48–72 hours. Request any layout, text, or color refinements with zero extra revision fees until you approve.",
  },
];

export const AFFORDABLE_TRANSPARENCY: ServiceFeatureCard[] = [
  {
    icon: "⚙️",
    title: "Engineered Modular Architecture",
    description:
      "Traditional agencies bill $2,000+ because they reinvent basic layouts from scratch or maintain bloated WordPress stacks. We build on clean, proven, lightning-fast code components customized to your brand.",
  },
  {
    icon: "🌍",
    title: "100% Remote Global Efficiency",
    description:
      "No downtown agency offices or layers of sales reps. You collaborate directly with the designers and engineers building your site, keeping costs radically accessible worldwide.",
  },
  {
    icon: "🤝",
    title: "A Risk-Free Introduction to Our Craft",
    description:
      "The $19 Starter package lets entrepreneurs experience PixelCraftStudios quality upfront. Many clients return as their business grows for unlimited-page Premium sites ($249), SEO ($149/mo), or digital marketing.",
  },
  {
    icon: "🔓",
    title: "100% Ownership — Zero Subscription Trap",
    description:
      "Wix and Squarespace lock you into $200–$600/year forever. With PixelCraftStudios, you pay $19 USD once, own your website code outright, and can host it on modern global edge platforms with free tiers.",
  },
];

export const AFFORDABLE_PROCESS: ProcessStep[] = [
  {
    number: "01",
    icon: "📝",
    title: "Send Your 5-Minute Brief",
    description:
      "Tell us your business name, what you sell, preferred colors, and the 3 pages you want. No complex paperwork or lengthy discovery calls required.",
  },
  {
    number: "02",
    icon: "🖥️",
    title: "Preview in 2–3 Business Days",
    description:
      "We design and code your custom responsive website and send a live preview link. Ask for any adjustments — unlimited revisions are included at no extra cost.",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Launch Live Worldwide",
    description:
      "Once approved, we deliver your SEO-ready website files or help deploy them live to your domain so you can start attracting Google traffic and client inquiries immediately.",
  },
];

export const AFFORDABLE_IDEAL_FOR: ServiceFeatureCard[] = [
  {
    icon: "🚀",
    title: "New Small Businesses",
    description:
      "Establish instant online credibility on day one without burning your startup capital on agency retainers.",
  },
  {
    icon: "💼",
    title: "Freelancers & Consultants",
    description:
      "Showcase your services, bio, and inquiry form cleanly so prospects trust you enough to book a call.",
  },
  {
    icon: "🔧",
    title: "Local Service Trades",
    description:
      "Plumbers, cleaners, tutors, landscapers, and contractors who need a fast website that turns Google searches into inquiries.",
  },
  {
    icon: "☕",
    title: "Cafés & Local Shops",
    description:
      "Display your menu, opening hours, location, and contact details without paying monthly website builder fees.",
  },
  {
    icon: "💡",
    title: "Startups Testing an MVP",
    description:
      "Validate a new product, offer, or market worldwide with a crisp landing page in under 72 hours for $19.",
  },
  {
    icon: "📲",
    title: "Social-Only Brands",
    description:
      "Move beyond Instagram or Facebook DMs with an owned website you control and can rank on Google Search.",
  },
];

export const AFFORDABLE_FAQS: FaqItem[] = [
  {
    question: "Is the $19 Starter website really a one-time payment with no hidden fees?",
    answer:
      "Yes. You pay $19 USD once for custom design and development of up to 3 responsive, SEO-ready pages with unlimited revisions. PixelCraftStudios charges zero monthly platform fees, zero lock-in subscriptions, and zero surprise revision fees.",
  },
  {
    question: "What exactly is included in the $19 Starter website package?",
    answer:
      "The $19 Starter package includes up to 3 custom-designed pages (such as Home, About/Services, and Contact), mobile-first responsive layout, on-page SEO structure (unique title tags, meta descriptions, semantic H1–H3 headings, and image alt tags), a working contact form, social media links, unlimited revisions, and 2–3 business day delivery.",
  },
  {
    question: "Do I need to pay extra for a domain name and hosting?",
    answer:
      "You own your domain name directly (typically $10–$12/year from registrars like Cloudflare, Porkbun, or Namecheap — never marked up by us). Because we deliver clean, lightweight static/modern code rather than bloated CMS installations, you can host your Starter site on generous free tiers from Vercel, Netlify, or Cloudflare Pages for $0/month.",
  },
  {
    question: "How is PixelCraftStudios able to offer a custom website for $19 USD?",
    answer:
      "We combine streamlined, component-driven web engineering with a 100% remote studio model — eliminating traditional agency overhead. Offering an accessible $19 Starter package also allows small businesses worldwide to test our craftsmanship risk-free before upgrading later to our $249 Premium package, monthly SEO, or digital marketing.",
  },
  {
    question: "Will my $19 website actually be SEO-friendly and rank on Google?",
    answer:
      "Yes. Unlike cheap drag-and-drop pages full of messy scripts, your $19 Starter website is coded with clean semantic HTML, fast mobile load speeds, proper heading hierarchy, optimized title/meta tags, and crawlable links — giving Google everything it needs to index and evaluate your business from day one.",
  },
  {
    question: "How fast will I receive my $19 website?",
    answer:
      "You receive your initial custom design preview within 2–3 business days after submitting your business details, logo (if you have one), and text/service summary. Unlimited revisions are completed promptly until you approve launch.",
  },
  {
    question: "Can I upgrade to more pages, a blog, or monthly SEO later?",
    answer:
      "Absolutely. Because your Starter site is built on clean, scalable architecture, you can seamlessly expand into our $249 Premium Website (unlimited pages, blog setup, local/global SEO setup, and 30-day support) or add monthly SEO ($149/mo) whenever your business is ready.",
  },
];

/* ═══════════════════════════════════════════════════
   PRICING HUB FAQS (/pricing)
   ═══════════════════════════════════════════════════ */

export const PRICING_HUB_FAQS: FaqItem[] = [
  {
    question: "Are all PixelCraftStudios prices listed in USD for international clients?",
    answer:
      "Yes. Every package — starting with our $19 USD Starter Website — is transparently priced in US Dollars (USD) with no geographic markups, whether you are in the United States, United Kingdom, Canada, Australia, Europe, or Asia-Pacific.",
  },
  {
    question: "What is the difference between the $19 Starter and $249 Premium website packages?",
    answer:
      "The $19 Starter package is a one-time, fast-turnaround custom website with up to 3 pages, core on-page SEO, mobile responsiveness, contact form, and unlimited revisions — ideal for getting online fast. The $249 Premium package is a full growth platform with unlimited pages, advanced SEO + blog setup, Google Maps & local/global SEO setup, lead-capture conversion optimization, and 30 days of post-launch support.",
  },
  {
    question: "Do SEO or Digital Marketing plans require a 12-month contract?",
    answer:
      "No. Both our SEO plans (starting at $149/month) and Digital Marketing plans (starting at $199/month) are transparent month-to-month plans with zero long-term lock-ins.",
  },
  {
    question: "Can I bundle a website with SEO or digital marketing?",
    answer:
      "Yes. Many clients launch with our $19 Starter or $249 Premium website and immediately pair it with Local or Growth SEO ($149–$299/mo) so their brand ranks faster on Google. Mention multiple services on our contact page for a unified roadmap.",
  },
  {
    question: "How do I get started with the $19 Starter website today?",
    answer:
      "Click 'Start for $19' on any Starter card or visit our contact page with the Starter plan selected. Share your business name, industry, and 3 desired pages — we reply within 24 hours and deliver your initial custom preview within 2–3 business days.",
  },
];
