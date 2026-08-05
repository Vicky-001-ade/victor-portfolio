import { Project, Service, Testimonial, StatItem } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'melyon-beauty',
    title: 'MELYON BEAUTY',
    client: 'Melyon Stockholm',
    industry: 'Inclusive Luxury Skincare',
    year: '2026',
    category: 'Shopify Store',
    tagline: 'Scandinavian Minimalist Skincare & Botanical E-Commerce',
    description: 'A high-performance luxury Shopify flagship crafted for Melyon Beauty, effortlessly fusing Scandinavian architectural elegance with West African botanical heritage. Features fluid typography, intelligent skin diagnostic quizzes, dynamic cart upsells, and lightning-fast page transitions.',
    challenge: 'Melyon needed an ultra-refined digital home to showcase their inclusive clinical formulations, balancing editorial beauty aesthetics with seamless DTC conversion optimization.',
    solution: 'Engineered a bespoke Liquid architecture with interactive shade & skin diagnostic tools, slide-out upsell cart drawers, rich ingredient modal breakdowns, and sub-second page loads.',
    shopifyFeatures: [
      'Custom Liquid Architecture',
      'Skin Diagnostic Quiz Engine',
      'Dynamic Upsell Cart Drawer',
      'Multi-Currency & Geo-IP Routing',
      'Interactive Botanical Explorer'
    ],
    metrics: [
      { label: 'Conversion Rate', value: '+142%' },
      { label: 'Average Order Value', value: '+$84' },
      { label: 'Mobile Page Speed', value: '98/100' }
    ],
    image: 'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924392/75615e249609757.6a343456caec6_yevpal.webp',
    secondaryImages: [
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785848898/4c399a248665051.6a35e25d20c40_uguzdw.webp',
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924475/72d331249032105.6a36024b339cb_ngfnb3.webp'
    ],
    mockupType: 'editorial',
    accentColor: '#C7FF3D',
    liveUrl: 'https://melyon.co',
    featured: true
  },
  {
    id: 'eco-skin-essentials',
    title: 'ECO-SKIN ESSENTIALS',
    client: 'Eco-Skin Labs',
    industry: 'Premium Skincare & Wellness',
    year: '2025',
    category: 'Shopify Store',
    tagline: 'Botanical Clinical Skincare E-Commerce Experience',
    description: 'A soothing, high-contrast digital sanctuary designed to highlight bio-active ingredients and recurring subscription plans for high-tier beauty enthusiasts.',
    challenge: 'Transitioning a boutique clinical formulation brand to a direct-to-consumer powerhouse without losing consumer trust or brand prestige.',
    solution: 'Designed an interactive Regimen Quiz tool, seamless Recharge subscription integration, ingredient breakdown modal system, and instant product sample add-on cart logic.',
    shopifyFeatures: [
      'Custom Skin Diagnostics Quiz',
      'Recharge Subscription Integration',
      'Interactive Ingredient Explorer',
      'Instant Sample Upsell Engine'
    ],
    metrics: [
      { label: 'Recurring Subscriptions', value: '+310%' },
      { label: 'Quiz Completion Rate', value: '78%' },
      { label: 'Revenue Lift', value: '$2.4M' }
    ],
    image: 'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924475/72d331249032105.6a36024b339cb_ngfnb3.webp',
    secondaryImages: [
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924713/3fe631249386025.6a342dc0412f6_xueo8w.webp',
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785812633/dacae75a-8b30-4f3e-b94b-3db9a5c74a15_s8kmjf.png'
    ],
    mockupType: 'duo',
    accentColor: '#55DFFF',
    liveUrl: 'https://ecoskin.example.com',
    featured: true
  },
  {
    id: 'willa-fertility',
    title: 'SHOPIFY RESTAURANTS',
    client: 'Artisanal Hospitality Group',
    industry: 'Food & Beverage / Hospitality',
    year: '2025',
    category: 'UI/UX & Shopify',
    tagline: 'Next-Gen Food Ordering & Delivery E-Commerce Platform',
    description: 'An appetizing, high-performance Shopify storefront engineered for artisanal food brands and restaurant groups. Features real-time local delivery scheduling, dynamic digital menu ordering, catering bundle builders, and seamless POS synchronization.',
    challenge: 'Restaurants needed a direct-to-consumer digital ordering portal to eliminate third-party delivery commission fees while delivering a luxury dining brand experience.',
    solution: 'Engineered a custom Shopify storefront with real-time pickup/delivery scheduling, dish customization drawers, recurring catering subscriptions, and lightning-fast mobile order checkout.',
    shopifyFeatures: [
      'Real-Time Local Delivery Scheduler',
      'Custom Digital Menu Configurator',
      'POS & Inventory Synchronization',
      'Catering & Event Bundle Engine',
      'Mobile Quick-Checkout Drawer'
    ],
    metrics: [
      { label: 'Direct Order Growth', value: '+185%' },
      { label: 'Commission Savings', value: '$120K+' },
      { label: 'Mobile Checkout Speed', value: '1.1s' }
    ],
    image: 'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924713/3fe631249386025.6a342dc0412f6_xueo8w.webp',
    secondaryImages: [
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924392/75615e249609757.6a343456caec6_yevpal.webp'
    ],
    mockupType: 'desktop',
    accentColor: '#FF6B4A',
    liveUrl: 'https://restaurants.example.com',
    featured: true
  },
  {
    id: 'smartart-ai',
    title: 'ECO-SKIN ESSENTIALS',
    client: 'Eco-Skin Formulations',
    industry: 'Clean Beauty & Sustainable Skincare',
    year: '2026',
    category: 'Creative Digital Experience',
    tagline: 'Bio-Active Clean Beauty & Sustainable DTC Storefront',
    description: 'An ultra-clean, bio-focused Shopify flagship crafted for Eco-Skin Essentials. Fuses botanical aesthetics with high-converting skincare subscription workflows, interactive ingredient breakdown modals, and diagnostic skin quizzes.',
    challenge: 'Communicating zero-waste sustainable packaging values alongside clinical skincare potency while driving recurring monthly subscriber growth.',
    solution: 'Engineered a custom Liquid theme featuring an interactive Skin Diagnostics Quiz, automated Recharge subscription upsells, live carbon-offset checkout badge, and sub-second mobile page loads.',
    shopifyFeatures: [
      'Custom Skin Diagnostics Quiz',
      'Recharge Recurring Subscriptions',
      'Interactive Ingredient Breakdown',
      'Instant Sample Cart Upsell Engine',
      'Zero-Waste Carbon Footprint Tracker'
    ],
    metrics: [
      { label: 'Subscription Conversion', value: '+240%' },
      { label: 'Average Order Value', value: '+$68' },
      { label: 'Carbon Offset Tracked', value: '12 Tons' }
    ],
    image: 'https://res.cloudinary.com/tl7exdl8/image/upload/v1785848898/4c399a248665051.6a35e25d20c40_uguzdw.webp',
    secondaryImages: [
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924475/72d331249032105.6a36024b339cb_ngfnb3.webp'
    ],
    mockupType: 'editorial',
    accentColor: '#C7FF3D',
    liveUrl: 'https://ecoskinessentials.example.com',
    featured: false
  },
  {
    id: 'melyon',
    title: 'CARERS HUB SHOPIFY STORE',
    client: 'Carers Hub Healthcare',
    industry: 'Healthcare & Medical Supplies',
    year: '2025',
    category: 'Shopify Store',
    tagline: 'Empathetic Accessibility-First Caregiving & Medical E-Commerce',
    description: 'A reassuring, accessibility-first medical & caregiving e-commerce platform built for Carers Hub. Features high-contrast WCAG 2.1 AA navigation, automated care kit subscriptions, product assistance quizzes, and 1-click re-ordering.',
    challenge: 'Simplifying complex caregiving product catalogs into an effortless, stress-free purchasing journey for elderly users and busy healthcare professionals.',
    solution: 'Built an accessible custom Shopify store with enlarged touch targets, simplified 1-click cart reorders, live care consultant chat integration, and structured multi-item care package bundles.',
    shopifyFeatures: [
      'WCAG 2.1 AA Accessible UI/UX',
      'Automated Care Kit Subscriptions',
      'Product Finder & Assistance Quiz',
      '1-Click Quick Re-Order Drawer',
      'Live Healthcare Advisor Integration'
    ],
    metrics: [
      { label: 'Accessibility Rating', value: '100/100' },
      { label: 'Repeat Orders', value: '+195%' },
      { label: 'Checkout Satisfaction', value: '99.4%' }
    ],
    image: 'https://res.cloudinary.com/tl7exdl8/image/upload/v1785812633/dacae75a-8b30-4f3e-b94b-3db9a5c74a15_s8kmjf.png',
    secondaryImages: [
      'https://res.cloudinary.com/tl7exdl8/image/upload/v1785924713/3fe631249386025.6a342dc0412f6_xueo8w.webp'
    ],
    mockupType: 'mobile',
    accentColor: '#173F35',
    liveUrl: 'https://melyon.example.com',
    featured: false
  }
];

export const SERVICES_DATA: Service[] = [
  {
    number: '01',
    title: 'Shopify Architecture & Design',
    subtitle: 'Bespoke Shopify Plus Flagships',
    description: 'Custom Liquid & Hydrogen storefronts engineered for high-growth brands. Unmatched speed, custom cart drawers, bundle builders, and bespoke conversion architecture.',
    deliverables: [
      'Custom Liquid Theme Development',
      'Shopify Plus Setup & Migration',
      'Slide-Out Cart & Upsell Engine',
      'Product Customizer & Bundle Builders',
      'App Integration & Optimization'
    ],
    iconName: 'ShoppingBag',
    accent: '#C7FF3D'
  },
  {
    number: '02',
    title: 'E-commerce Experience',
    subtitle: 'Conversion-Focused Digital Retail',
    description: 'Designing frictionless buying journeys that reduce drop-off and maximize Average Order Value through intuitive layout hierarchy, visual triggers, and strategic UX.',
    deliverables: [
      'Conversion Rate Optimization (CRO)',
      'Checkout Flow Streamlining',
      'Subscription & Membership UI',
      'Personalized Product Recommendation',
      'Mobile-First E-commerce Architecture'
    ],
    iconName: 'TrendingUp',
    accent: '#8B5CF6'
  },
  {
    number: '03',
    title: 'UI/UX Design Systems',
    subtitle: 'Scalable Digital Aesthetics',
    description: 'Comprehensive design systems that give your digital brand total consistency across mobile apps, web storefronts, and promotional micro-experiences.',
    deliverables: [
      'Figma Component Design Systems',
      'Interactive Micro-Interactions',
      'Typography & Color Hierarchy',
      'Responsive Layout Guidelines',
      'Accessibility & Usability Audits'
    ],
    iconName: 'LayoutGrid',
    accent: '#55DFFF'
  },
  {
    number: '04',
    title: 'Interactive Website Design',
    subtitle: 'Memorable Editorial Experiences',
    description: 'High-impact promotional websites and brand stories that captivate visitors with smooth GSAP animations, fluid transitions, and editorial typography.',
    deliverables: [
      'GSAP & Kinetic Motion Design',
      '3D Visual & Canvas Interactions',
      'Brand Identity Digital Adaptation',
      'Editorial Layout Design',
      'Custom Cursor & Interaction States'
    ],
    iconName: 'Sparkles',
    accent: '#B7E63B'
  },
  {
    number: '05',
    title: 'Website Redesign & Revamp',
    subtitle: 'Transform Outdated Stores',
    description: 'Turn slow, cluttered websites into sleek, ultra-fast modern digital flagships that outperform competitors and build immense brand authority.',
    deliverables: [
      'Legacy Platform Migration to Shopify',
      'Performance & Speed Audits',
      'Brand Refresh & Re-positioning',
      'SEO & Structure Preservation',
      'Mobile Experience Overhaul'
    ],
    iconName: 'RefreshCw',
    accent: '#A78BFA'
  },
  {
    number: '06',
    title: 'Creative Digital Experience',
    subtitle: 'Awwwards-Level Digital Art',
    description: 'Experimental campaigns, product drops, and immersive 3D/Interactive showcases that generate organic buzz and establish your brand at the absolute pinnacle.',
    deliverables: [
      'Interactive Product Launch Campaign',
      '3D Interactive Product Showcases',
      'Experimental WebGL & Canvas FX',
      'Viral Lookbook & Editorial Sites',
      'Spatial & Audio-Visual Experiences'
    ],
    iconName: 'Palette',
    accent: '#173F35'
  }
];

export const STATS_DATA: StatItem[] = [
  { value: 4, suffix: '+', label: 'Years Experience', sublabel: 'Specialized in Shopify & UI/UX' },
  { value: 50, suffix: '+', label: 'Projects Completed', sublabel: 'E-commerce & Digital Flagships' },
  { value: 25, suffix: '+', label: 'Happy Clients', sublabel: 'Global Luxury & D2C Brands' },
  { value: 100, suffix: '%', label: 'Creative Energy', sublabel: 'Obsessed with Perfection' }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: 'Victor redefined what our Shopify store could be. His design elevated our silk apparel brand to feel like a high-fashion editorial, while our conversion rate soared by 142% within two weeks of launch.',
    clientName: 'Elena Rostova',
    role: 'Founder & Creative Director',
    company: 'Comme Si Luxury',
    metric: '+142% Conversion Rate',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '2',
    quote: 'Working with Victor Creative Studio was seamless. He blends world-class aesthetic taste with deep technical knowledge of Shopify Liquid architecture. Our subscriptions jumped 3x!',
    clientName: 'Marcus Vance',
    role: 'VP of Growth',
    company: 'Eco-Skin Essentials',
    metric: '+$2.4M Annual Revenue',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '3',
    quote: 'The level of motion detail, kinetic typography, and fluid user interactions Victor delivered is unmatched. He turns standard web pages into memorable digital experiences.',
    clientName: 'Sophia Lin',
    role: 'Head of Brand',
    company: 'Willa Health',
    metric: '4.9/5 Trust Score',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '4',
    quote: 'From zero-accessibility compliance to a perfect 100 WCAG score, Victor transformed Carers Hub into a clean, stress-free medical storefront that our customers love using.',
    clientName: 'David Sterling',
    role: 'Operations Director',
    company: 'Carers Hub Healthcare',
    metric: '+195% Repeat Orders',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '5',
    quote: 'Sub-second mobile loading speeds combined with custom bundle builders drove our Average Order Value up by $68. Victor is the top 1% Shopify designer in the industry.',
    clientName: 'Amara Okafor',
    role: 'E-Commerce Lead',
    company: 'Botanical Formulations',
    metric: '+$68 Avg Order Value',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '6',
    quote: 'Our brand launch went viral on social media thanks to the interactive 3D showcase Victor created. The attention to detail in hover effects and motion triggers is mind-blowing.',
    clientName: 'Jonathan Cross',
    role: 'CMO & Partner',
    company: 'Apex Activewear',
    metric: '3.8x Mobile Engagement',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300&auto=format&fit=crop'
  }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'DISCOVER & AUDIT',
    subtitle: 'Uncovering Brand DNA & Strategic Gaps',
    description: 'We analyze your current storefront, target demographic, conversion bottlenecks, and brand ambitions to map out a winning digital strategy.'
  },
  {
    number: '02',
    title: 'STRATEGIZE & WIREFRAME',
    subtitle: 'Structuring Frictionless Conversion Pathways',
    description: 'We build high-fidelity wireframes, mapping out cart logic, upsell drawer pathways, mobile UX triggers, and content hierarchy.'
  },
  {
    number: '03',
    title: 'DESIGN & MOTION',
    subtitle: 'Crafting World-Class Visual Identity',
    description: 'We craft pixel-perfect UI with futuristic display typography, custom 3D mockups, interactive micro-animations, and dual dark/light theme systems.'
  },
  {
    number: '04',
    title: 'DEVELOP & SHOPIFY',
    subtitle: 'Clean Custom Liquid & Performance Engineering',
    description: 'We turn designs into ultra-fast custom Shopify Liquid code with sub-second loads, dynamic cart drawers, and seamless app integrations.'
  },
  {
    number: '05',
    title: 'LAUNCH & OPTIMIZE',
    subtitle: 'Flawless QA & Continuous Revenue Growth',
    description: 'Rigorous cross-device QA, analytics tracking setup, SEO preservation, speed optimization, and launch support for maximum impact.'
  }
];
