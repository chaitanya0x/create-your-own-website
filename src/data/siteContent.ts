export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  websiteTypeValue: string;
  iconName: 'building' | 'shopping-bag' | 'briefcase' | 'utensils' | 'rocket' | 'code';
  featured?: boolean;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: 'wallet' | 'cpu' | 'globe' | 'smartphone' | 'palette' | 'headphones';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  highlighted?: boolean;
  features: string[];
}

export type PortfolioCategory =
  | 'All'
  | 'Business Website'
  | 'Restaurant Website'
  | 'E-Commerce Website'
  | 'Portfolio Website';

export interface PortfolioDemoItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  summary: string;
  highlights: string[];
  imagePath: string;
  imageAlt: string;
  accentGradient: string;
}

export interface PlaceholderTestimonial {
  id: string;
  slotLabel: string;
  placeholderRole: string;
  placeholderQuote: string;
  projectType: string;
}

export const WEBSITE_TYPE_OPTIONS = [
  'Business Website',
  'E-Commerce Website',
  'Portfolio Website',
  'Restaurant Website',
  'Landing Page',
  'Custom Web Application',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    number: '01.',
    title: 'Business Websites',
    description:
      'Professional websites for small and large businesses built to establish credibility, explain your services clearly, and convert visitors into enquiries.',
    websiteTypeValue: 'Business Website',
    iconName: 'building',
    featured: true,
  },
  {
    id: 'ecommerce-websites',
    number: '02.',
    title: 'E-Commerce Websites',
    description:
      'Online shopping websites with structured product displays, category browsing, shopping carts, and seamless checkout integration.',
    websiteTypeValue: 'E-Commerce Website',
    iconName: 'shopping-bag',
  },
  {
    id: 'portfolio-websites',
    number: '03.',
    title: 'Portfolio Websites',
    description:
      'Personal portfolios and professional showcase websites tailored for creators, consultants, architects, and freelancers.',
    websiteTypeValue: 'Portfolio Website',
    iconName: 'briefcase',
  },
  {
    id: 'restaurant-websites',
    number: '04.',
    title: 'Restaurant Websites',
    description:
      'Restaurant websites with digital menus, curated food galleries, location details, and convenient reservation or WhatsApp ordering options.',
    websiteTypeValue: 'Restaurant Website',
    iconName: 'utensils',
  },
  {
    id: 'landing-pages',
    number: '05.',
    title: 'Landing Pages',
    description:
      'High-converting landing pages designed for startups, product launches, local promotions, and targeted marketing campaigns.',
    websiteTypeValue: 'Landing Page',
    iconName: 'rocket',
  },
  {
    id: 'custom-web-apps',
    number: '06.',
    title: 'Custom Web Applications',
    description:
      'Custom functional web solutions built around your specific business workflows, booking systems, or interactive customer tools.',
    websiteTypeValue: 'Custom Web Application',
    iconName: 'code',
    featured: true,
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    description:
      'Professional websites without expensive agency overhead or inflated development costs.',
    iconName: 'wallet',
  },
  {
    id: 'fully-functional',
    title: 'Fully Functional',
    description:
      "We don't just create attractive designs. We build websites with working features, forms, and integrations.",
    iconName: 'cpu',
  },
  {
    id: 'domain-benefits',
    title: 'Domain Benefits',
    description:
      'Get domain benefits included in eligible packages, with renewal terms clearly explained upfront.',
    iconName: 'globe',
  },
  {
    id: 'mobile-friendly',
    title: 'Mobile Friendly',
    description:
      'Your website works smoothly across smartphones, tablets, laptops, and desktop computers.',
    iconName: 'smartphone',
  },
  {
    id: 'custom-designs',
    title: 'Custom Designs',
    description:
      'Every website is tailored to your business identity, audience, and functional requirements.',
    iconName: 'palette',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Direct, responsive guidance throughout planning, design review, launch, and post-launch support.',
    iconName: 'headphones',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Contact Us',
    description:
      'Tell us about your business, goals, and website requirements via our form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Choose Your Design',
    description:
      'Discuss the layout, features, branding, and visual appearance you want for your website.',
  },
  {
    step: '03',
    title: 'We Build It',
    description:
      'Our team develops your professional, mobile-responsive, and fully functional website.',
  },
  {
    step: '04',
    title: 'Launch Your Website',
    description:
      'Your website goes live and your business is ready to attract and serve more customers.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle: 'For individuals and small businesses.',
    features: [
      'Professional website design',
      'Mobile responsive layout',
      'Essential business pages',
      'Contact integration',
      'Basic SEO setup',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    subtitle: 'For growing businesses.',
    highlighted: true,
    features: [
      'Everything in Starter',
      'Custom website design',
      'Additional business sections',
      'WhatsApp integration',
      'Enhanced functionality',
      'Domain benefits according to package terms',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'For businesses requiring advanced functionality.',
    features: [
      'Everything in Business',
      'Advanced custom features',
      'E-commerce or custom functionality where applicable',
      'Advanced design customization',
      'Priority support',
      'Domain benefits according to package terms',
    ],
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Business Website',
  'Restaurant Website',
  'E-Commerce Website',
  'Portfolio Website',
];

export const PORTFOLIO_DEMOS: PortfolioDemoItem[] = [
  {
    id: 'demo-business',
    title: 'Corporate Advisory & Local Business Showcase',
    category: 'Business Website',
    summary:
      'Structured multi-section service layout with clear service breakdowns, lead enquiry capture, and mobile-first navigation.',
    highlights: ['Service Architecture', 'Lead Enquiry Flow', 'Mobile Responsive'],
    imagePath: '/src/assets/images/demo_business_website_1796444235791.jpg',
    imageAlt:
      'Demo project mockup of a modern corporate advisory and local business website displayed on a laptop',
    accentGradient: 'from-slate-900 via-blue-950 to-indigo-950',
  },
  {
    id: 'demo-restaurant',
    title: 'Bistro Digital Menu & Table Reservation Site',
    category: 'Restaurant Website',
    summary:
      'Appetizing showcase featuring categorized menus, dish previews, opening hours, and direct reservation enquiry options.',
    highlights: ['Digital Menu Layout', 'Reservation Enquiry', 'Desktop & Mobile Sync'],
    imagePath: '/src/assets/images/demo_restaurant_website_1796444236840.jpg',
    imageAlt:
      'Demo project mockup of a restaurant website with digital menu and table booking on laptop and smartphone',
    accentGradient: 'from-slate-900 via-slate-800 to-blue-950',
  },
  {
    id: 'demo-ecommerce',
    title: 'Minimalist Storefront & Cart Experience',
    category: 'E-Commerce Website',
    summary:
      'Clean product merchandising grid with category filtering, interactive shopping cart drawer, and streamlined checkout flow.',
    highlights: ['Product Catalog Grid', 'Slide-Out Cart Drawer', 'Checkout Integration'],
    imagePath: '/src/assets/images/demo_ecommerce_website_1796444236887.jpg',
    imageAlt:
      'Demo project mockup of an e-commerce store website showing product cards and shopping cart sidebar',
    accentGradient: 'from-blue-950 via-slate-900 to-indigo-950',
  },
  {
    id: 'demo-portfolio',
    title: 'Architectural & Creative Studio Portfolio',
    category: 'Portfolio Website',
    summary:
      'Editorial project grid designed for independent professionals and studios to present selected work and capture client briefs.',
    highlights: ['Visual Case Grid', 'Editorial Typography', 'Direct Contact Flow'],
    imagePath: '/src/assets/images/demo_portfolio_website_1796444237934.jpg',
    imageAlt:
      'Demo project mockup of a clean architectural and creative portfolio website on a desktop monitor',
    accentGradient: 'from-slate-900 via-indigo-950 to-slate-900',
  },
];

export const PLACEHOLDER_TESTIMONIALS: PlaceholderTestimonial[] = [
  {
    id: 'testimonial-slot-1',
    slotLabel: 'Verified Client Review Slot 01',
    placeholderRole: 'Local Business Owner (Placeholder)',
    placeholderQuote:
      'This dedicated space is reserved for genuine feedback from a local business client once their website launch is completed and reviewed.',
    projectType: 'Business Website',
  },
  {
    id: 'testimonial-slot-2',
    slotLabel: 'Verified Client Review Slot 02',
    placeholderRole: 'Restaurant Partner (Placeholder)',
    placeholderQuote:
      'This placeholder card demonstrates how verified restaurant client reviews and project outcomes will be displayed here.',
    projectType: 'Restaurant Website',
  },
  {
    id: 'testimonial-slot-3',
    slotLabel: 'Verified Client Review Slot 03',
    placeholderRole: 'Startup Founder (Placeholder)',
    placeholderQuote:
      'Authentic customer quotes, verified business names, and launch results will replace this sample card as client projects are published.',
    projectType: 'E-Commerce Website',
  },
];
