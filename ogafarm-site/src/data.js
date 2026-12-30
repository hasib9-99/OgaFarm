// All page content lives here. Edit wording, links and images in this file.
import {
  Leaf, Users, Truck, ShieldCheck, Sprout, TrendingUp, MapPin, Globe, MessageCircle,
  Building2, Handshake, GraduationCap, Wrench, Stethoscope, Cpu, BarChart3,
  BadgeCheck, Store, Package, Wheat, Tractor, FlaskConical, Plane,
  CircleDollarSign, Clock, UserCheck, Megaphone, Brain, HeartHandshake,
  FileCheck2, Eye, Gift, Lightbulb,
} from 'lucide-react'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Consultants', href: '#consultants' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
]

export const values = [
  { icon: Lightbulb, title: 'Innovation', text: 'Leveraging technology and artificial intelligence to address meaningful agricultural and commercial challenges.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Promoting transparency, accountability and responsible business practices.' },
  { icon: Users, title: 'Accessibility', text: 'Creating opportunities for individuals, farmers, professionals and businesses to participate in the agricultural economy.' },
  { icon: BadgeCheck, title: 'Trust', text: 'Encouraging reliable commercial relationships and responsible marketplace participation.' },
  { icon: Handshake, title: 'Collaboration', text: 'Building meaningful partnerships across agricultural and non-agricultural industries.' },
  { icon: Sprout, title: 'Empowerment', text: 'Supporting entrepreneurship, employment, business growth and improved livelihoods.' },
  { icon: Leaf, title: 'Sustainability', text: 'Encouraging efficient agricultural practices, reduced waste and responsible resource utilization.' },
]

export const problems = [
  { icon: Store, title: 'Limited Market Access', text: 'Farmers frequently experience difficulties finding reliable buyers, resulting in unsold produce, reduced income and missed commercial opportunities.' },
  { icon: Clock, title: 'Post-Harvest Losses and Agricultural Waste', text: 'Perishable agricultural products can deteriorate before reaching buyers, resulting in financial losses and reduced food availability.' },
  { icon: CircleDollarSign, title: 'Rising Agricultural Input Costs', text: 'Increasing costs of seeds, fertilizers, feed, equipment and livestock supplies, combined with limited access to competing suppliers, make it difficult to compare prices and identify alternatives.' },
  { icon: Package, title: 'Fragmented Agricultural Supply Chains', text: 'Disconnected relationships between farmers, buyers, suppliers and transporters create delays, communication challenges and operational inefficiencies.' },
  { icon: Truck, title: 'Transportation and Logistics Challenges', text: 'Farmers and businesses struggle to identify suitable transporters, compare costs and coordinate the movement of agricultural products.' },
  { icon: Building2, title: 'Inefficient Business Procurement', text: 'Restaurants, hotels, bakeries, supermarkets, wholesalers and processors need consistent supplies. Finding reliable suppliers, comparing quotations and coordinating deliveries can be time-consuming and costly.' },
  { icon: Users, title: 'Limited Purchasing Power', text: 'Individuals, households and smaller businesses may struggle to access wholesale prices because they cannot independently purchase large quantities.' },
  { icon: Eye, title: 'Food Safety and Limited Source Traceability', text: 'Limited visibility into product origin, handling and preservation can make it difficult to identify potential food quality and safety concerns. Direct connections with producers can support accountability and investigations.' },
  { icon: UserCheck, title: 'Limited Agricultural Employment Opportunities', text: 'Farm workers and skilled professionals experience difficulties finding suitable employment, while agricultural businesses struggle to recruit qualified personnel.' },
  { icon: GraduationCap, title: 'Limited Access to Agricultural Consultants', text: 'Farmers and entrepreneurs may struggle to identify qualified professionals for crop production, livestock management, farm operations, agricultural investments and business development.' },
  { icon: Megaphone, title: 'Limited Digital Business Visibility', text: 'Many agricultural businesses lack accessible digital storefronts to showcase products, promote services and reach customers beyond their immediate locations.' },
  { icon: Gift, title: 'Limited Access to Commercial Benefits', text: 'Farmers and agricultural entrepreneurs face increasing business and personal expenses, with limited access to organized discounts and value-added services.' },
  { icon: MessageCircle, title: 'Information and Communication Gaps', text: 'Limited timely information about availability, market demand, pricing, supplier options and opportunities can affect planning and decision-making.' },
]

export const solutions = [
  {
    icon: Sprout,
    audience: 'Farmers and Agro-Farmers',
    title: 'Grow Your Market. Expand Your Opportunities.',
    text: 'Personalized digital storefronts, product listings, pricing and quantity management, harvest schedules, availability calendars, buyer requests, quotations, promotions, reviews, shareable links and business management tools help farmers build trusted customer relationships.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Building2,
    audience: 'Business Buyers',
    title: 'Source Smarter. Buy Better.',
    text: 'Restaurants, hotels, bakeries, supermarkets, wholesalers, processors and caterers can access sourcing, bulk purchasing, procurement requests, farmer discovery, quotation comparison, availability information, delivery coordination and repeat purchasing tools. Business buyer registration is free.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Users,
    audience: 'Individual and Group Buyers',
    title: 'Buy Together. Access Greater Value.',
    text: 'Individuals, households, communities and cooperatives can combine purchasing requirements, access bulk quantities and negotiate competitive prices. The platform also supports the vision of diaspora customers sourcing products for loved ones.',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Tractor,
    audience: 'Farm Suppliers',
    title: 'Connect Your Products With Agricultural Businesses.',
    text: 'Showcase seeds, seedlings, fertilizers, soil improvement products, feed, day-old chicks, livestock supplies, machinery, tools, irrigation equipment, crop protection and veterinary supplies. Receive enquiries, provide quotations and establish repeat relationships.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Wheat,
    audience: 'Perishable and Surplus Produce Marketplace',
    title: 'Reduce Waste. Recover Value.',
    text: 'Promote discounted, cosmetically imperfect or surplus produce that remains safe and suitable for its intended use, reducing avoidable waste and helping buyers discover competitively priced products.',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Truck,
    audience: 'Transportation and Local Delivery',
    title: 'Connecting Agriculture With Reliable Transportation.',
    text: 'Connect with motorcycles, cargo tricycles, vans and small, medium or large trucks. Capabilities include transporter verification, vehicle capacity, quotations, scheduling, tracking and delivery confirmation. Local transporter registration is free.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Globe,
    audience: 'Commercial Logistics and International Shipping',
    title: 'Connecting Agricultural Businesses Beyond Borders.',
    text: 'Connect with commercial logistics and shipping companies for domestic and international cargo, different transportation methods, cargo requirements, delivery timelines and destinations.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: UserCheck,
    audience: 'Farm Workers and Agricultural Employment',
    title: 'Connecting Talent With Agricultural Opportunities.',
    text: 'Discover employment and recruit general and skilled farm workers, farm managers, supervisors, poultry and livestock attendants, equipment operators, crop production workers, harvesting and packaging personnel, drivers and other agricultural support professionals.',
    image: 'https://images.unsplash.com/photo-1746014929708-fcb859fd3185?auto=format&fit=crop&w=1200&q=80',
    alt: 'Two farm workers harvesting leafy greens in a field',
  },
  {
    icon: MapPin,
    audience: 'Local Market Discovery',
    title: 'Discover Markets. Connect With Opportunities.',
    text: 'Farmers, buyers and communities can identify agricultural markets and commercial opportunities. Community members can contribute local market information to improve visibility.',
    visual: 'map',
  },
  {
    icon: Megaphone,
    audience: 'Digital Storefronts and Social Commerce',
    title: 'Your Agricultural Business. Beyond Your Location.',
    text: 'Farmers and suppliers can showcase their businesses through shareable storefront and product links designed for WhatsApp, Facebook, Instagram, TikTok, X and YouTube.',
    visual: 'social',
  },
]

export const moreSolutions = [
  {
    icon: Brain,
    title: 'Artificial Intelligence and Intelligent Automation',
    lead: 'Smarter Technology for Agricultural Businesses.',
    text: 'AI-enabled capabilities are designed to support intelligent buyer, farmer and supplier matching, digital customer assistance, personalized recommendations, product discovery, demand and availability insights, decision support, automated notifications, reminders and customer enquiries.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust, Safety and Accountability',
    lead: 'Building Confidence Across the Agricultural Value Chain.',
    text: 'Our framework includes user and business verification, transporter and vehicle verification, transparent pricing and quotations, secure payment processing through payment providers, buyer-controlled delivery confirmation, payout security, reviews, quality concerns and dispute management, transaction records and privacy protection.',
  },
  {
    icon: FileCheck2,
    title: 'Food Source Visibility and Accountability',
    lead: 'Know where your food comes from.',
    text: 'Direct connections between producers and buyers, seller profiles, product information and transaction records aim to improve visibility into product origins and support accountability when quality or food safety concerns arise.',
  },
  {
    icon: HeartHandshake,
    title: 'Exclusive Member Benefits',
    lead: 'More Than an Agricultural Subscription.',
    text: 'Our strategic partnership programme is designed to provide eligible subscribed farmers and farm suppliers with access to participating partner discounts, commercial offers and value-added services, supporting their wider business and economic well-being.',
  },
]

export const consultantAreas = [
  { icon: BarChart3, title: 'Agricultural and Farm Management Consultancy', text: 'Farm establishment, operational planning, production management and business development.' },
  { icon: Sprout, title: 'Crop Production and Agronomy', text: 'Crop selection, planting strategies, soil and pest management and production improvement.' },
  { icon: Wheat, title: 'Poultry and Livestock Consultancy', text: 'Poultry farming, livestock production, nutrition, housing, breeding and operational management.' },
  { icon: Stethoscope, title: 'Veterinary and Animal Health Services', text: 'Animal health guidance, disease prevention and welfare services from appropriately qualified professionals.' },
  { icon: Wrench, title: 'Agricultural Engineering and Mechanization', text: 'Equipment selection, mechanization, irrigation and infrastructure planning.' },
  { icon: TrendingUp, title: 'Agribusiness and Investment Advisory', text: 'Business planning, feasibility assessments, financial planning and commercial development.' },
  { icon: FlaskConical, title: 'Food Quality and Safety Consultancy', text: 'Food handling, preservation, quality management and applicable food safety practices.' },
  { icon: GraduationCap, title: 'Agricultural Training and Capacity Building', text: 'Professional development, practical training and knowledge sharing.' },
  { icon: Cpu, title: 'Agricultural Technology and Digital Advisory', text: 'Technology adoption, digital business management, innovation and automation.' },
]

export const partnerCategories = [
  'Agricultural associations and cooperatives', 'Equipment manufacturers', 'Farm input suppliers',
  'Logistics and shipping companies', 'Financial institutions', 'Insurance providers',
  'Healthcare and wellness organizations', 'Educational and training institutions', 'Technology and telecommunications companies',
  'Retailers, supermarkets and consumer goods providers', 'Travel and hospitality organizations', 'Food and beverage companies',
  'Entertainment and lifestyle businesses', 'Government and development organizations', 'Professional and business service providers',
]

export const registrationOptions = [
  'Farmer', 'Business Buyer', 'Individual or Group Buyer', 'Farm Supplier',
  'Transporter', 'Logistics Company', 'Farm Worker', 'Consultant', 'Strategic Partner',
]

export const contactCategories = [
  'General enquiry', 'Farmer registration', 'Business buyer', 'Individual or group buyer',
  'Farm supplier', 'Transporter', 'Logistics company', 'Farm worker', 'Consultant', 'Strategic partnership', 'Support'
]

// Hero verbs. `solution` is an index into `solutions`.
export const verbs = [
  { word: 'Produce.', text: 'Find the seeds, feed, tools and equipment your farm needs.', solution: 3 },
  { word: 'Sell.', text: 'Show your harvest on your own storefront and share it anywhere.', solution: 0 },
  { word: 'Buy.', text: 'Source from farmers, compare quotations and buy in bulk.', solution: 1 },
  { word: 'Deliver.', text: 'Connect with transporters, from motorcycles to large trucks.', solution: 5 },
  { word: 'Save.', text: 'Combine orders with other buyers and negotiate better prices.', solution: 2 },
  { word: 'Grow.', text: 'Find skilled farm workers, or your next job in agriculture.', solution: 7 },
]

// Where each problem's "how we help" button leads, in the same order as `problems`.
// A number is an index into `solutions`; a string is a section id.
export const problemAnswers = [
  { to: 0, label: 'Farmers and Agro-Farmers' },
  { to: 4, label: 'Surplus Produce Marketplace' },
  { to: 3, label: 'Farm Suppliers' },
  { to: 'ecosystem', label: 'The connected ecosystem' },
  { to: 5, label: 'Transportation and Local Delivery' },
  { to: 1, label: 'Business Buyers' },
  { to: 2, label: 'Individual and Group Buyers' },
  { to: 'more-value', label: 'Food Source Visibility' },
  { to: 7, label: 'Agricultural Employment' },
  { to: 'consultants', label: 'Agricultural Consultants' },
  { to: 9, label: 'Digital Storefronts' },
  { to: 'partners', label: 'Member Benefits' },
  { to: 8, label: 'Local Market Discovery' },
]

// Ecosystem map. Links are two-way, so list each pair once.
export const roles = [
  { id: 'farmers', icon: Sprout, label: 'Farmers', text: 'Sell to every kind of buyer, and reach the suppliers, transport, workers and expertise a farm depends on.' },
  { id: 'buyers', icon: Building2, label: 'Business buyers', text: 'Restaurants, hotels, supermarkets and processors source from farmers and coordinate delivery.' },
  { id: 'groups', icon: Users, label: 'Individuals and groups', text: 'Households, communities and cooperatives combine orders to reach bulk quantities and competitive prices.' },
  { id: 'diaspora', icon: Plane, label: 'Diaspora buyers', text: 'People abroad source farm products for loved ones at home.' },
  { id: 'suppliers', icon: Tractor, label: 'Farm suppliers', text: 'Offer seeds, feed, machinery and tools to farms, and receive enquiries and quotation requests.' },
  { id: 'transport', icon: Truck, label: 'Local transporters', text: 'Move produce by motorcycle, tricycle, van or truck between farms, suppliers and buyers.' },
  { id: 'logistics', icon: Globe, label: 'Logistics companies', text: 'Carry domestic and international cargo for agricultural businesses.' },
  { id: 'workers', icon: UserCheck, label: 'Farm workers', text: 'Find jobs, from harvesting and packaging to equipment operation and farm management.' },
  { id: 'consultants', icon: GraduationCap, label: 'Consultants', text: 'Offer professional advice to farms and agricultural businesses that need it.' },
  { id: 'markets', icon: MapPin, label: 'Local markets', text: 'Become easier to find for the farmers, buyers and communities around them.' },
  { id: 'partners', icon: Handshake, label: 'Strategic partners', text: 'Offer discounts and services to eligible subscribed farmers and farm suppliers.' },
]
export const roleLinks = [
  ['farmers', 'buyers'], ['farmers', 'groups'], ['farmers', 'diaspora'], ['farmers', 'suppliers'],
  ['farmers', 'transport'], ['farmers', 'logistics'], ['farmers', 'workers'], ['farmers', 'consultants'],
  ['farmers', 'markets'], ['farmers', 'partners'], ['buyers', 'transport'], ['buyers', 'logistics'],
  ['buyers', 'markets'], ['groups', 'transport'], ['groups', 'markets'], ['diaspora', 'transport'],
  ['suppliers', 'transport'], ['suppliers', 'logistics'], ['suppliers', 'partners'],
]

// Join picker: extra detail for each entry of `registrationOptions`, in the same order.
export const joinDetails = [
  { icon: Sprout, text: 'Sell through your own storefront, manage listings and harvest schedules, and receive buyer requests.' },
  { icon: Building2, text: 'Source in bulk, compare quotations and coordinate delivery. Registration is free.' },
  { icon: Users, text: 'Combine orders with others to reach bulk quantities and negotiate competitive prices.' },
  { icon: Tractor, text: 'Show your products to agricultural businesses, receive enquiries and provide quotations.' },
  { icon: Truck, text: 'Offer your motorcycle, tricycle, van or truck for farm deliveries. Local registration is free.' },
  { icon: Globe, text: 'Connect with businesses that need domestic and international cargo moved.' },
  { icon: UserCheck, text: 'Discover general and skilled jobs across agriculture.' },
  { icon: GraduationCap, text: 'Show your qualifications and services, and connect with potential clients.' },
  { icon: Handshake, text: 'Work with us to offer value to farmers, suppliers and their communities.' },
]

// Logos are trimmed to the artwork and shown whole. logoBg is the background colour of the logo, so it fills the card.
export const featuredPartners = [
  { name: 'Swiftport Express', url: 'https://swiftsport-express.com/', logo: '/partners/swiftport-express-trim.webp', logoBg: '#1c0702', tag: 'Logistics partner', desc: 'Strategic logistics partner supporting farmers with discounted rates, access to domestic and international logistics, cargo transportation and shipping services for agricultural products and other eligible goods.' },
  { name: 'De-Young Comprehensive College', url: 'https://deyoungschools.com/', logo: '/partners/deyoung-comprehensive-college-trim.webp', logoBg: '#000', tag: 'Education partner', desc: "Offering discounts to eligible farmers' children as a partnership with OgaFarm, supporting the families behind our food system." },
  { name: 'Noli Kitchen', url: 'https://www.instagram.com/nolikitchen2', logo: '/partners/noli-kitchen-trim.webp', logoBg: '#000', tag: 'Food partner', desc: 'A proud partner of OgaFarm, supporting the connection between quality agricultural produce and food businesses.' },
  { name: 'Luzingu', logo: '/partners/luzingu-trim.webp', logoBg: '#fbf7ee', tag: 'AI e-commerce partner', url: 'https://www.luzingu.app/', desc: 'Through OgaFarm’s proposed partnership with Luzingu, farmers and farm suppliers can access AI-powered tools to create online stores, build their brands, promote products and reach new customers. Eligible paid OgaFarm members could also enjoy exclusive discounts on Luzingu’s services.' },
]

// Leadership. Full posters are in public/team/. The wording below comes from the posters: it is shown on phones, where
// poster text is too small to read, and used as the picture description everywhere.
export const director = { name: 'Uche O. Boniface', poster: '/team/uche-boniface-poster.webp' }
export const team = [
  {
    name: 'Vanessa Acha', role: 'Director of Logistics', detail: 'OgaFarm Strategic Partner, Swiftport Express', poster: '/team/vanessa-acha-poster.webp',
    bio: 'Vanessa Acha brings logistics and operational expertise to OgaFarm, with a focus on delivery coordination, transportation planning and the efficient movement of goods across local and international markets.',
    listTitle: 'Her logistics focus',
    list: ['Logistics planning and dispatch coordination', 'Careful cargo handling and safe delivery', 'Local and international transportation', 'Strengthening agricultural supply chains through our partnership'],
  },
  {
    name: 'Mahelia Cruz', role: 'IT Engineer', poster: '/team/mahelia-cruz-poster.webp',
    bio: 'Mahelia brings technology and creative design to the OgaFarm team. Through Luzingu, she helps farmers and farm suppliers build a recognisable, professional business identity.',
    listTitle: 'Her design services for farmers',
    list: ['Customised clothing for your farm and team', 'Branded product packaging and labels', 'Promotional merchandise for your business', 'AI-assisted designs for your business identity'],
  },
  {
    name: 'Tosin Oyelade', role: 'Governance and Risk Consultant', detail: 'Security Compliance & AI Governance Specialist', poster: '/team/tosin-oyelade-poster.webp',
    bio: 'Every sale starts with trust. Tosin helps OgaFarm put the right controls in place, so farmers, suppliers and buyers can trade with confidence.',
    listTitle: 'My mandate for OgaFarm',
    list: ['Sets clear governance that earns member trust', 'Spots platform, partner and supply chain risks early', 'Strengthens protection of farmer and buyer data', "Guides responsible use of OgaFarm's AI tools"],
  },
]

export const PARTNERSHIP_EMAIL = 'Partnership@farmoga.com'
export const MARKETING_EMAIL = 'Marketing@farmoga.com'

// Paste the store links here when the app is published, for example android: 'https://play.google.com/store/apps/details?id=...'
// One link is enough. The store buttons then appear in the Join section and the app window, and the chatbot says the app
// is available. While both are empty, people register by email.
export const APP_LINKS = { android: '', ios: '' }
export const stores = [['Get it on Google Play', APP_LINKS.android], ['Download on the App Store', APP_LINKS.ios]].filter(([, url]) => url)

// Subscription plans stay hidden until the details are confirmed. Set to true to publish them.
// Preview them any time at http://localhost:5173/?preview=pricing
export const SHOW_PRICING = false
export const plans = [
  { name: 'Monthly', months: 1, price: 5000, period: 'every month', note: '60-day introductory trial', tone: 'bg-white', button: 'btn-dark' },
  { name: 'Half-yearly', months: 6, price: 25000, period: 'every six months', tone: 'bg-lime text-forest-dark', button: 'btn-dark' },
  { name: 'Annual', months: 12, price: 40000, period: 'every twelve months', tone: 'bg-forest-dark text-white', button: 'btn-maize' },
]

export const WHATSAPP = 'https://wa.me/2348103589159'
