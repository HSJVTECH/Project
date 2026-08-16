/**
 * Acticos Private Limited — Site Constants
 * Central source of truth for all site-wide data.
 */

// ─────────────────────────────────────────────
//  COMPANY INFO
// ─────────────────────────────────────────────
export const COMPANY = {
  name: 'Acticos Private Limited',
  shortName: 'Acticos',
  tagline: 'Engineering the Future of Chemical Distribution',
  description:
    'Acticos Private Limited is a leading chemical distribution and trading company supplying high-quality chemicals across pharmaceutical, cosmetic, industrial, agro, food, laboratory, specialty, and performance industries worldwide.',
  founded: '2010',
  email: 'info@acticos.com',
  phone: '+91 98765 43210',
  altPhone: '+91 87654 32109',
  address: {
    line1: '123 Chemical Industrial Park',
    line2: 'MIDC, Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400093',
    country: 'India',
  },
  social: {
    linkedin: 'https://linkedin.com/company/acticos',
    twitter: 'https://twitter.com/acticos',
    facebook: 'https://facebook.com/acticos',
    instagram: 'https://instagram.com/acticos',
  },
};

// ─────────────────────────────────────────────
//  NAVIGATION LINKS
// ─────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Industries', path: '/industries' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

// ─────────────────────────────────────────────
//  STATISTICS
// ─────────────────────────────────────────────
export const STATISTICS = [
  {
    id: 'products',
    value: 1000,
    suffix: '+',
    label: 'Products',
    description: 'Diverse chemical portfolio',
    icon: 'flask',
  },
  {
    id: 'countries',
    value: 20,
    suffix: '+',
    label: 'Countries',
    description: 'Global distribution network',
    icon: 'globe',
  },
  {
    id: 'clients',
    value: 500,
    suffix: '+',
    label: 'Clients',
    description: 'Trusted worldwide partnerships',
    icon: 'users',
  },
  {
    id: 'satisfaction',
    value: 99,
    suffix: '%',
    label: 'Customer Satisfaction',
    description: 'Consistently exceeding expectations',
    icon: 'star',
  },
];

// ─────────────────────────────────────────────
//  INDUSTRIES
// ─────────────────────────────────────────────
export const INDUSTRIES = [
  {
    id: 'industrial',
    title: 'Industrial Chemicals',
    shortTitle: 'Industrial',
    description:
      'Supplying a comprehensive range of industrial chemicals for manufacturing, processing, and heavy industries with consistent quality and reliable delivery.',
    icon: 'factory',
    color: '#00D4FF',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    borderColor: 'rgba(0, 212, 255, 0.3)',
    applications: ['Metal Treatment', 'Water Treatment', 'Paper & Pulp', 'Textile Processing'],
  },
  {
    id: 'pharmaceutical',
    title: 'Pharmaceutical Raw Materials',
    shortTitle: 'Pharma',
    description:
      'GMP-compliant pharmaceutical intermediates and APIs supplied to leading drug manufacturers with full documentation and traceability.',
    icon: 'pill',
    color: '#38BDF8',
    gradient: 'from-sky-500/20 to-cyan-500/10',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    applications: ['Active Ingredients', 'Excipients', 'Solvents', 'Intermediates'],
  },
  {
    id: 'cosmetics',
    title: 'Cosmetic Ingredients',
    shortTitle: 'Cosmetics',
    description:
      'Premium cosmetic raw materials and active ingredients for beauty and personal care formulations meeting international safety standards.',
    icon: 'sparkles',
    color: '#818CF8',
    gradient: 'from-indigo-500/20 to-purple-500/10',
    borderColor: 'rgba(129, 140, 248, 0.3)',
    applications: ['Emollients', 'Actives', 'Preservatives', 'Fragrances'],
  },
  {
    id: 'agro',
    title: 'Agro Chemicals',
    shortTitle: 'Agro',
    description:
      'High-efficacy agrochemical raw materials and formulation inputs supporting agricultural productivity and crop protection worldwide.',
    icon: 'leaf',
    color: '#34D399',
    gradient: 'from-emerald-500/20 to-green-500/10',
    borderColor: 'rgba(52, 211, 153, 0.3)',
    applications: ['Pesticides', 'Herbicides', 'Fungicides', 'Fertilizer Inputs'],
  },
  {
    id: 'food',
    title: 'Food Ingredients',
    shortTitle: 'Food',
    description:
      'Food-grade ingredients and additives meeting FSSAI, FDA, and international standards for the food and beverage processing industry.',
    icon: 'utensils',
    color: '#FBBF24',
    gradient: 'from-amber-500/20 to-yellow-500/10',
    borderColor: 'rgba(251, 191, 36, 0.3)',
    applications: ['Preservatives', 'Flavor Enhancers', 'Acidulants', 'Stabilizers'],
  },
  {
    id: 'laboratory',
    title: 'Laboratory Chemicals',
    shortTitle: 'Laboratory',
    description:
      'High-purity reagents, analytical standards, and laboratory chemicals for research institutions, universities, and quality control labs.',
    icon: 'beaker',
    color: '#F472B6',
    gradient: 'from-pink-500/20 to-rose-500/10',
    borderColor: 'rgba(244, 114, 182, 0.3)',
    applications: ['Analytical Grade', 'Research Grade', 'HPLC Solvents', 'Standards'],
  },
  {
    id: 'specialty',
    title: 'Specialty Chemicals',
    shortTitle: 'Specialty',
    description:
      'Advanced specialty chemicals engineered for specific high-performance applications across electronics, coatings, and advanced manufacturing.',
    icon: 'atom',
    color: '#A78BFA',
    gradient: 'from-violet-500/20 to-purple-500/10',
    borderColor: 'rgba(167, 139, 250, 0.3)',
    applications: ['Electronic Chemicals', 'Coatings', 'Adhesives', 'Advanced Materials'],
  },
  {
    id: 'performance',
    title: 'Performance Chemicals',
    shortTitle: 'Performance',
    description:
      'Functional performance chemicals and fine chemicals that deliver measurable improvements in product performance and process efficiency.',
    icon: 'zap',
    color: '#FB923C',
    gradient: 'from-orange-500/20 to-amber-500/10',
    borderColor: 'rgba(251, 146, 60, 0.3)',
    applications: ['Lubricants', 'Catalysts', 'Surfactants', 'Corrosion Inhibitors'],
  },
];

// ─────────────────────────────────────────────
//  PRODUCTS
// ─────────────────────────────────────────────
export const PRODUCTS = [
  {
    id: 'industrial-chemicals',
    category: 'Industrial Chemicals',
    description:
      'Comprehensive range of industrial chemicals for manufacturing, processing, and treatment applications.',
    items: [
      'Sulphuric Acid', 'Hydrochloric Acid', 'Nitric Acid', 'Sodium Hydroxide',
      'Potassium Hydroxide', 'Chlorine', 'Ammonia', 'Hydrogen Peroxide',
    ],
    icon: 'factory',
    color: '#00D4FF',
  },
  {
    id: 'specialty-chemicals',
    category: 'Specialty Chemicals',
    description:
      'High-performance specialty chemicals engineered for specific technical and industrial applications.',
    items: [
      'Polyvinyl Alcohol', 'Titanium Dioxide', 'Zinc Oxide', 'Silica Gel',
      'Activated Carbon', 'Zeolites', 'Ion Exchange Resins', 'Specialty Polymers',
    ],
    icon: 'atom',
    color: '#38BDF8',
  },
  {
    id: 'cosmetic-ingredients',
    category: 'Cosmetic Ingredients',
    description:
      'Premium cosmetic raw materials and functional ingredients for beauty and personal care.',
    items: [
      'Hyaluronic Acid', 'Niacinamide', 'Retinol', 'Vitamin C',
      'Glycerin', 'Cetyl Alcohol', 'Dimethicone', 'Allantoin',
    ],
    icon: 'sparkles',
    color: '#818CF8',
  },
  {
    id: 'pharma-raw-materials',
    category: 'Pharmaceutical Raw Materials',
    description:
      'GMP-certified pharmaceutical raw materials, intermediates, and excipients.',
    items: [
      'Paracetamol', 'Ibuprofen', 'Aspirin', 'Citric Acid',
      'Lactose', 'Microcrystalline Cellulose', 'Magnesium Stearate', 'PVP',
    ],
    icon: 'pill',
    color: '#34D399',
  },
  {
    id: 'agro-chemicals',
    category: 'Agro Chemicals',
    description:
      'High-quality agrochemical raw materials for crop protection and agricultural productivity.',
    items: [
      'Glyphosate', 'Chlorpyrifos', 'Mancozeb', 'Imidacloprid',
      'Atrazine', 'Cypermethrin', 'Pendimethalin', 'Propiconazole',
    ],
    icon: 'leaf',
    color: '#FBBF24',
  },
  {
    id: 'food-ingredients',
    category: 'Food Ingredients',
    description:
      'Food-grade ingredients and additives meeting global food safety standards.',
    items: [
      'Citric Acid', 'Sodium Benzoate', 'Ascorbic Acid', 'Potassium Sorbate',
      'Acetic Acid', 'Lactic Acid', 'Xanthan Gum', 'Carrageenan',
    ],
    icon: 'utensils',
    color: '#F472B6',
  },
  {
    id: 'laboratory-chemicals',
    category: 'Laboratory Chemicals',
    description:
      'High-purity analytical and research grade chemicals for laboratory applications.',
    items: [
      'Acetonitrile HPLC', 'Methanol AR', 'Ethanol AR', 'Acetone AR',
      'Chloroform AR', 'Diethyl Ether', 'Hexane HPLC', 'Toluene AR',
    ],
    icon: 'beaker',
    color: '#A78BFA',
  },
  {
    id: 'solvents',
    category: 'Solvents',
    description:
      'Industrial and laboratory-grade solvents for manufacturing, extraction, and synthesis.',
    items: [
      'Isopropyl Alcohol', 'Ethyl Acetate', 'Butyl Acetate', 'MEK',
      'MIBK', 'DMF', 'DMSO', 'NMP',
    ],
    icon: 'droplets',
    color: '#FB923C',
  },
];

// ─────────────────────────────────────────────
//  SERVICES
// ─────────────────────────────────────────────
export const SERVICES = [
  {
    id: 'sourcing',
    title: 'Global Chemical Sourcing',
    description:
      'Strategic sourcing of chemicals from certified manufacturers across USA, Europe, China, India, and Southeast Asia.',
    icon: 'globe',
    features: ['Verified Suppliers', 'Quality Audits', 'Competitive Pricing', 'Bulk Procurement'],
  },
  {
    id: 'logistics',
    title: 'Supply Chain & Logistics',
    description:
      'End-to-end supply chain management with temperature-controlled warehousing and global shipping expertise.',
    icon: 'truck',
    features: ['Cold Chain Logistics', 'Bulk Tankers', 'Air Freight', 'Sea Freight'],
  },
  {
    id: 'quality',
    title: 'Quality Assurance',
    description:
      'Rigorous quality testing and certification services including CoA, MSDS, and regulatory documentation.',
    icon: 'shield',
    features: ['CoA Documentation', 'MSDS Sheets', 'Third-Party Testing', 'ISO Certified'],
  },
  {
    id: 'technical',
    title: 'Technical Support',
    description:
      'Expert technical consultation on chemical applications, formulation support, and regulatory compliance.',
    icon: 'headset',
    features: ['Formulation Support', 'Regulatory Guidance', 'Application Consulting', '24/7 Support'],
  },
  {
    id: 'regulatory',
    title: 'Regulatory Compliance',
    description:
      'Complete regulatory support for REACH, FDA, GMP, FSSAI, and other international compliance requirements.',
    icon: 'clipboard',
    features: ['REACH Compliance', 'FDA Documentation', 'GMP Certification', 'FSSAI Standards'],
  },
  {
    id: 'packaging',
    title: 'Custom Packaging',
    description:
      'Flexible packaging solutions including drums, IBC tanks, bulk containers, and specialty packaging.',
    icon: 'package',
    features: ['Custom Labels', 'UN Certified Packing', 'Bulk Containers', 'Specialty Packaging'],
  },
];

// ─────────────────────────────────────────────
//  WHY CHOOSE US
// ─────────────────────────────────────────────
export const WHY_CHOOSE_US = [
  {
    id: '01',
    title: 'Reliable Supply Chain',
    description:
      'Our diversified global supplier network ensures uninterrupted supply even during market disruptions.',
    icon: 'link',
    color: '#00D4FF',
  },
  {
    id: '02',
    title: 'Global Network',
    description:
      'Strategic partnerships across 20+ countries ensure we source the best chemicals at competitive prices.',
    icon: 'globe',
    color: '#38BDF8',
  },
  {
    id: '03',
    title: 'Quality Assurance',
    description:
      'Every product undergoes rigorous quality testing backed by full documentation and traceability.',
    icon: 'shield',
    color: '#818CF8',
  },
  {
    id: '04',
    title: 'Technical Support',
    description:
      'Our chemistry experts provide formulation support, application guidance, and regulatory assistance.',
    icon: 'headset',
    color: '#34D399',
  },
  {
    id: '05',
    title: 'Fast Delivery',
    description:
      'Optimized logistics network with strategically located warehouses ensures timely and reliable delivery.',
    icon: 'zap',
    color: '#FBBF24',
  },
  {
    id: '06',
    title: 'Competitive Pricing',
    description:
      'Direct manufacturer relationships and bulk procurement power enable us to offer the most competitive prices.',
    icon: 'tag',
    color: '#F472B6',
  },
];

// ─────────────────────────────────────────────
//  CORE VALUES
// ─────────────────────────────────────────────
export const CORE_VALUES = [
  {
    id: 'quality',
    title: 'Quality',
    description: 'Uncompromising standards in every chemical we supply.',
    icon: 'star',
    color: '#00D4FF',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Continuously evolving to meet the changing needs of industries.',
    icon: 'lightbulb',
    color: '#38BDF8',
  },
  {
    id: 'trust',
    title: 'Trust',
    description: 'Building long-term relationships founded on transparency and reliability.',
    icon: 'handshake',
    color: '#818CF8',
  },
  {
    id: 'supply',
    title: 'Reliable Supply Chain',
    description: 'Ensuring uninterrupted supply through a robust global sourcing network.',
    icon: 'link',
    color: '#34D399',
  },
  {
    id: 'global',
    title: 'Global Network',
    description: 'Leveraging worldwide partnerships for superior sourcing and reach.',
    icon: 'globe',
    color: '#FBBF24',
  },
  {
    id: 'sustainability',
    title: 'Sustainability',
    description: 'Committed to environmentally responsible chemical distribution.',
    icon: 'leaf',
    color: '#4ADE80',
  },
];

// ─────────────────────────────────────────────
//  TESTIMONIALS
// ─────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Dr. Rajesh Sharma',
    role: 'Head of Procurement',
    company: 'PharmaBridge Laboratories',
    content:
      'Acticos has been our trusted pharmaceutical raw material supplier for over 5 years. Their consistent quality, complete documentation, and responsive team make them an invaluable partner in our supply chain.',
    rating: 5,
    avatar: 'RS',
    avatarColor: '#00D4FF',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    role: 'Supply Chain Director',
    company: 'NaturaCos Beauty Group',
    content:
      'The quality of cosmetic ingredients from Acticos is exceptional. Their technical team helped us reformulate two of our flagship products, and the results exceeded our expectations.',
    rating: 5,
    avatar: 'PM',
    avatarColor: '#818CF8',
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'VP Operations',
    company: 'AgroGreen International',
    content:
      'Acticos delivers consistently high-purity agro chemicals on time, every time. Their global logistics network has never let us down, even during supply chain disruptions.',
    rating: 5,
    avatar: 'MC',
    avatarColor: '#34D399',
  },
  {
    id: 4,
    name: 'Sarah Williams',
    role: 'R&D Manager',
    company: 'FoodTech Solutions Ltd.',
    content:
      'Outstanding service and product quality. Acticos understands food safety requirements deeply and ensures all documentation is FSSAI and FDA compliant. Highly recommended.',
    rating: 5,
    avatar: 'SW',
    avatarColor: '#FBBF24',
  },
  {
    id: 5,
    name: 'Arun Kumar',
    role: 'Plant Manager',
    company: 'IndoChem Manufacturing',
    content:
      'We switched our industrial chemical supply to Acticos three years ago and have not looked back. Competitive pricing, reliable delivery, and excellent technical support.',
    rating: 5,
    avatar: 'AK',
    avatarColor: '#F472B6',
  },
];

// ─────────────────────────────────────────────
//  FAQ
// ─────────────────────────────────────────────
export const FAQ_DATA = [
  {
    id: 1,
    question: 'What industries does Acticos serve?',
    answer:
      'Acticos serves a wide range of industries including Pharmaceutical, Cosmetics, Industrial, Agro Chemicals, Food & Beverage, Laboratory Research, Specialty Chemicals, Performance Chemicals, Fine Chemicals, and Solvents. Our diverse portfolio covers over 1,000 products.',
  },
  {
    id: 2,
    question: 'What quality certifications does Acticos hold?',
    answer:
      'We supply chemicals that comply with ISO 9001, GMP, USP, EP, BP, JP, FCC, and other international pharmacopoeial and industrial standards. All products come with Certificates of Analysis (CoA), Material Safety Data Sheets (MSDS), and full regulatory documentation.',
  },
  {
    id: 3,
    question: 'What is the minimum order quantity?',
    answer:
      'Minimum order quantities vary by product and grade. We cater to both small-scale laboratory requirements as well as bulk industrial procurement. Contact our sales team for specific MOQ details for your required product.',
  },
  {
    id: 4,
    question: 'Do you offer sample quantities for evaluation?',
    answer:
      'Yes, we offer sample quantities for qualified customers to evaluate product quality before committing to bulk orders. Sample requests can be submitted through our contact form or by contacting our sales team directly.',
  },
  {
    id: 5,
    question: 'Which countries do you export to?',
    answer:
      'Acticos has an established export network covering 20+ countries across Asia, Middle East, Africa, Europe, and the Americas. We manage all export documentation, customs compliance, and international shipping logistics.',
  },
  {
    id: 6,
    question: 'How do you ensure supply chain continuity?',
    answer:
      'We maintain strategic relationships with multiple certified manufacturers across different geographies. Our multi-source procurement strategy and safety stock maintenance ensure supply continuity even during market disruptions or geopolitical challenges.',
  },
  {
    id: 7,
    question: 'What payment terms do you offer?',
    answer:
      'We offer flexible payment terms based on customer relationship and order size, including advance payment, Letter of Credit (LC), and credit terms for established customers. Contact our finance team for detailed payment structure discussions.',
  },
  {
    id: 8,
    question: 'Can you provide custom packaging and labeling?',
    answer:
      'Yes, we offer customized packaging solutions including private labeling, custom pack sizes, UN-certified hazardous material packaging, and specialty containers to meet your specific requirements.',
  },
];

// ─────────────────────────────────────────────
//  TIMELINE / COMPANY HISTORY
// ─────────────────────────────────────────────
export const TIMELINE = [
  {
    year: '2010',
    title: 'Company Founded',
    description: 'Acticos Private Limited established in Mumbai with a vision to revolutionize chemical distribution.',
  },
  {
    year: '2013',
    title: 'First International Export',
    description: 'Expanded operations with first chemical export to Southeast Asian markets.',
  },
  {
    year: '2015',
    title: 'ISO Certification',
    description: 'Achieved ISO 9001:2015 certification, reinforcing our commitment to quality management.',
  },
  {
    year: '2017',
    title: 'Pharma Division Launch',
    description: 'Launched dedicated pharmaceutical raw materials division with GMP-compliant product portfolio.',
  },
  {
    year: '2019',
    title: '500+ Product Portfolio',
    description: 'Expanded product catalog to over 500 chemicals across all major industry segments.',
  },
  {
    year: '2021',
    title: 'Global Network Expansion',
    description: 'Established supplier partnerships in 15+ countries, strengthening our global sourcing capabilities.',
  },
  {
    year: '2023',
    title: '1000+ Products Milestone',
    description: 'Crossed 1,000 products milestone with presence in 20+ countries and 500+ satisfied clients.',
  },
  {
    year: '2024',
    title: 'Digital Transformation',
    description: 'Launched digital ordering platform and AI-powered supply chain optimization tools.',
  },
];

// ─────────────────────────────────────────────
//  SUSTAINABILITY
// ─────────────────────────────────────────────
export const SUSTAINABILITY_INITIATIVES = [
  {
    id: 'green-sourcing',
    title: 'Green Sourcing',
    description: 'Priority sourcing from manufacturers with environmental certifications and sustainable production practices.',
    icon: 'leaf',
    metric: '40%',
    metricLabel: 'Green certified suppliers',
    color: '#4ADE80',
  },
  {
    id: 'carbon-footprint',
    title: 'Carbon Reduction',
    description: 'Active programs to reduce our carbon footprint through optimized logistics and energy-efficient operations.',
    icon: 'cloud',
    metric: '30%',
    metricLabel: 'CO₂ reduction target by 2030',
    color: '#38BDF8',
  },
  {
    id: 'safe-handling',
    title: 'Safe Chemical Handling',
    description: 'Comprehensive training and best practices for safe chemical handling, storage, and disposal.',
    icon: 'shield',
    metric: '100%',
    metricLabel: 'Safety compliant deliveries',
    color: '#00D4FF',
  },
  {
    id: 'eco-packaging',
    title: 'Eco-Friendly Packaging',
    description: 'Transitioning to recyclable and biodegradable packaging materials across our product lines.',
    icon: 'recycle',
    metric: '60%',
    metricLabel: 'Recyclable packaging by 2025',
    color: '#A78BFA',
  },
];

// ─────────────────────────────────────────────
//  GLOBAL PRESENCE NODES
// ─────────────────────────────────────────────
export const GLOBAL_NODES = [
  { id: 'india', name: 'India (HQ)', x: 67, y: 42, size: 'large', type: 'hq' },
  { id: 'china', name: 'China', x: 78, y: 32, size: 'medium', type: 'supplier' },
  { id: 'usa', name: 'USA', x: 22, y: 33, size: 'medium', type: 'market' },
  { id: 'germany', name: 'Germany', x: 50, y: 28, size: 'medium', type: 'supplier' },
  { id: 'uae', name: 'UAE', x: 60, y: 40, size: 'medium', type: 'market' },
  { id: 'singapore', name: 'Singapore', x: 78, y: 48, size: 'small', type: 'market' },
  { id: 'uk', name: 'UK', x: 47, y: 25, size: 'small', type: 'market' },
  { id: 'brazil', name: 'Brazil', x: 30, y: 58, size: 'small', type: 'market' },
  { id: 'australia', name: 'Australia', x: 82, y: 62, size: 'small', type: 'market' },
  { id: 'south-africa', name: 'South Africa', x: 54, y: 65, size: 'small', type: 'market' },
  { id: 'japan', name: 'Japan', x: 83, y: 34, size: 'small', type: 'market' },
  { id: 'france', name: 'France', x: 49, y: 28, size: 'small', type: 'supplier' },
];

// ─────────────────────────────────────────────
//  FOOTER LINKS
// ─────────────────────────────────────────────
export const FOOTER_LINKS = {
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Team', path: '/about#team' },
    { label: 'Careers', path: '/careers' },
    { label: 'News & Media', path: '/news' },
  ],
  products: [
    { label: 'Industrial Chemicals', path: '/products#industrial' },
    { label: 'Specialty Chemicals', path: '/products#specialty' },
    { label: 'Pharma Raw Materials', path: '/products#pharma' },
    { label: 'Cosmetic Ingredients', path: '/products#cosmetics' },
    { label: 'Agro Chemicals', path: '/products#agro' },
    { label: 'Food Ingredients', path: '/products#food' },
  ],
  services: [
    { label: 'Chemical Sourcing', path: '/services#sourcing' },
    { label: 'Supply Chain', path: '/services#logistics' },
    { label: 'Quality Assurance', path: '/services#quality' },
    { label: 'Technical Support', path: '/services#technical' },
    { label: 'Regulatory Compliance', path: '/services#regulatory' },
  ],
  legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Cookie Policy', path: '/cookies' },
    { label: 'Disclaimer', path: '/disclaimer' },
  ],
};

// ─────────────────────────────────────────────
//  COLOR PALETTE
// ─────────────────────────────────────────────
export const COLORS = {
  background: '#050816',
  secondary: '#0B1120',
  primary: '#00D4FF',
  accent: '#38BDF8',
  white: '#FFFFFF',
  card: 'rgba(255,255,255,0.05)',
};

// ─────────────────────────────────────────────
//  ANIMATION DELAYS (for stagger sequences)
// ─────────────────────────────────────────────
export const ANIMATION_DELAYS = {
  xs: 0.05,
  sm: 0.1,
  md: 0.15,
  lg: 0.2,
  xl: 0.3,
};
