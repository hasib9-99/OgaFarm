import { useState, useEffect, useRef } from 'react'
import {
  Menu, X, ArrowRight, Leaf, Users, Truck,
  ShieldCheck, Sprout, TrendingUp, MapPin, Phone, Mail, Globe, MessageCircle,
  Building2, Handshake, GraduationCap, Wrench, Stethoscope, Cpu, BarChart3,
  BadgeCheck, Store, Package, Wheat, Tractor, FlaskConical,
  CircleDollarSign, Clock, UserCheck, Megaphone, Brain, HeartHandshake,
  FileCheck2, Eye, Gift, Send,
  ChevronRight, CheckCircle2
} from 'lucide-react'

/* ---------- data ---------- */
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Consultants', href: '#consultants' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
]

const heroTags = ['Produce.', 'Sell.', 'Buy.', 'Deliver.', 'Save.', 'Grow.']

const stats = [
  { value: '10+', label: 'Participant categories across the ecosystem' },
  { value: 'End-to-end', label: 'From farm to market, logistics and expertise' },
  { value: 'Pan-African', label: 'Vision built for Nigeria and beyond' },
]

const values = [
  { icon: LightbulbIcon, title: 'Innovation', text: 'Leveraging technology and artificial intelligence to address meaningful agricultural and commercial challenges.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Promoting transparency, accountability and responsible business practices.' },
  { icon: Users, title: 'Accessibility', text: 'Creating opportunities for individuals, farmers, professionals and businesses to participate in the agricultural economy.' },
  { icon: BadgeCheck, title: 'Trust', text: 'Encouraging reliable commercial relationships and responsible marketplace participation.' },
  { icon: Handshake, title: 'Collaboration', text: 'Building meaningful partnerships across agricultural and non-agricultural industries.' },
  { icon: Sprout, title: 'Empowerment', text: 'Supporting entrepreneurship, employment, business growth and improved livelihoods.' },
  { icon: Leaf, title: 'Sustainability', text: 'Encouraging efficient agricultural practices, reduced waste and responsible resource utilization.' },
]

function LightbulbIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 21h6M12 3a7 7 0 0 0-4 12.7V18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 3Z"/>
      <path d="M9 18h6"/>
    </svg>
  )
}

const problems = [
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

const solutions = [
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
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: MapPin,
    audience: 'Local Market Discovery',
    title: 'Discover Markets. Connect With Opportunities.',
    text: 'Farmers, buyers and communities can identify agricultural markets and commercial opportunities. Community members can contribute local market information to improve visibility.',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Megaphone,
    audience: 'Digital Storefronts and Social Commerce',
    title: 'Your Agricultural Business. Beyond Your Location.',
    text: 'Farmers and suppliers can showcase their businesses through shareable storefront and product links designed for WhatsApp, Facebook, Instagram, TikTok and X.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
  },
]

const moreSolutions = [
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

const consultantAreas = [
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

const partnerCategories = [
  'Agricultural associations and cooperatives', 'Equipment manufacturers', 'Farm input suppliers',
  'Logistics and shipping companies', 'Financial institutions', 'Insurance providers',
  'Healthcare and wellness organizations', 'Educational and training institutions', 'Technology and telecommunications companies',
  'Retailers, supermarkets and consumer goods providers', 'Travel and hospitality organizations', 'Food and beverage companies',
  'Entertainment and lifestyle businesses', 'Government and development organizations', 'Professional and business service providers',
]

const registrationOptions = [
  'Farmer', 'Business Buyer', 'Individual or Group Buyer', 'Farm Supplier',
  'Transporter', 'Logistics Company', 'Farm Worker', 'Consultant', 'Strategic Partner',
]

const contactCategories = [
  'General enquiry', 'Farmer registration', 'Business buyer', 'Individual or group buyer',
  'Farm supplier', 'Transporter', 'Logistics company', 'Farm worker', 'Consultant', 'Strategic partnership', 'Support'
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.unobserve(el) }
    }, { threshold: 0.12, ...options })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0px)' : `translateY(${y}px)`,
        transition: `opacity 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function CountUp({ end, suffix = '', duration = 1600 }) {
  const [ref, inView] = useInView()
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.floor(eased * end))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, end, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ---------- components ---------- */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const ids = ['home','about','solutions','consultants','partners','contact']
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const go = (href) => { setOpen(false); scrollTo(href.replace('#','')) }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" onClick={(e)=>{e.preventDefault();go('#home')}} className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-lime">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <span className={`block text-xl font-bold tracking-tight ${scrolled ? 'text-forest' : 'text-white'}`}>OgaFarm</span>
            <span className={`block text-[10px] font-medium tracking-[0.18em] uppercase ${scrolled ? 'text-muted' : 'text-white/70'}`}>Your Farm. Your Market.</span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map(l => {
            const isActive = active === l.href.replace('#','')
            return (
              <a key={l.href} href={l.href} onClick={(e)=>{e.preventDefault();go(l.href)}} className={`relative text-sm font-medium transition-colors hover:text-leaf ${scrolled ? (isActive ? 'text-leaf' : 'text-ink/80') : (isActive ? 'text-lime' : 'text-white/90 hover:text-white')}`}>
                {l.label}
                <span className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-current transition-all duration-300 ${isActive ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#contact" onClick={(e)=>{e.preventDefault();go('#contact')}} className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${scrolled ? 'text-forest hover:bg-forest/5' : 'text-white hover:bg-white/10'}`}>Partner With Us</a>
          <a href="#join" onClick={(e)=>{e.preventDefault();go('#join')}} className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-forest-dark transition hover:bg-[#c9ec86] hover:shadow-[0_8px_24px_rgba(183,224,106,0.35)]">
            Join Our Community <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className={`inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden ${scrolled ? 'text-forest' : 'text-white'}`} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className={`overflow-hidden border-t border-line bg-white shadow-lg transition-all duration-300 lg:hidden ${open ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent opacity-0'}`}>
        <nav className="flex flex-col gap-1 px-5 py-5">
          {navLinks.map(l => {
            const isActive = active === l.href.replace('#','')
            return (
              <a key={l.href} href={l.href} onClick={(e)=>{e.preventDefault();go(l.href)}} className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-leaf/10 text-leaf' : 'text-ink/80 hover:bg-sand'}`}>{l.label}</a>
            )
          })}
          <a href="#join" onClick={(e)=>{e.preventDefault();go('#join')}} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white">
            Join Our Community <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), 60); return () => clearTimeout(t) }, [])
  const reveal = (d = 0) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0px)' : 'translateY(18px)',
    transition: `opacity 800ms cubic-bezier(0.22,1,0.36,1) ${d}ms, transform 800ms cubic-bezier(0.22,1,0.36,1) ${d}ms`,
  })
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden bg-forest-dark">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1800&q=80" alt="Lush green farmland at sunrise" className="h-full w-full object-cover scale-[1.03]" style={{ transform: mounted ? 'scale(1)' : 'scale(1.04)', transition: 'transform 8000ms ease-out' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2f1c]/92 via-[#0f3d24]/78 to-[#143d28]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b2f1c]/70 via-transparent to-[#0b2f1c]/20" />
        <div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-lime/15 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute left-[45%] top-[20%] h-56 w-56 rounded-full bg-leaf/20 blur-3xl animate-blob-slow" />
        <div className="pointer-events-none absolute bottom-32 right-[20%] h-40 w-40 rounded-full bg-lime/10 blur-2xl animate-floaty" />
      </div>

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-5 pb-20 pt-32 lg:px-8 lg:pt-36">
        <div className="max-w-3xl">
          <p style={reveal(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse" />
            An agricultural technology initiative by Chatpliance Inc.
          </p>
          <h1 style={reveal(100)} className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Your Farm.
            <span className="block text-shimmer">Your Market.</span>
          </h1>
          <p style={reveal(180)} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Connecting Agriculture. Creating Opportunities. Improving Livelihoods.
          </p>
          <p style={reveal(240)} className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
            One connected agricultural ecosystem bringing together people, products, businesses, professional expertise, transportation and economic opportunities through technology.
          </p>

          <div style={reveal(300)} className="mt-8 flex flex-wrap gap-x-3 gap-y-2">
            {heroTags.map((t) => (
              <span key={t} className="text-sm font-semibold tracking-wide text-lime/90">{t}</span>
            ))}
          </div>

          <div style={reveal(360)} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#solutions" onClick={(e)=>{e.preventDefault();scrollTo('solutions')}} className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-forest-dark transition hover:bg-[#c9ec86] hover:shadow-[0_10px_30px_rgba(183,224,106,0.3)]">
              Explore OgaFarm <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#join" onClick={(e)=>{e.preventDefault();scrollTo('join')}} className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
              Join Our Community
            </a>
            <a href="#partners" onClick={(e)=>{e.preventDefault();scrollTo('partners')}} className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-white/90 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-lime">
              Partner With Us
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[#0b2f1c]/55 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          {stats.map((s, i) => (
            <div key={s.label} className="px-2 py-5 sm:px-6">
              <p className="text-lg font-semibold text-white">
                {i === 0 ? <><CountUp end={10} suffix="+" /></> : s.value}
              </p>
              <p className="mt-1 text-sm text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <a href="#about" onClick={(e)=>{e.preventDefault();scrollTo('about')}} className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition hover:text-white/90 lg:flex" aria-label="Scroll to about section">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/30 p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-lime animate-bounce" />
        </span>
      </a>
    </section>
  )
}
function MarqueeStrip() {
  const items = ['Farmers & Agro-Farmers', 'Business Buyers', 'Farm Suppliers', 'Transporters & Logistics', 'Farm Workers', 'Agricultural Consultants', 'Local Markets', 'Strategic Partners', 'Diaspora Buyers', 'Individual & Group Buyers']
  const doubled = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-line bg-white py-4">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent" />
      <div className="marquee-track gap-4 px-4">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-sand/70 px-4 py-2 text-sm font-medium text-ink/80">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <span className="section-label">01. About OgaFarm</span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Building the future of <span className="text-leaf">agriculture</span>, together.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            OgaFarm is an innovative agricultural technology platform developed under Chatpliance Inc., Canada, with a vision to transform how agricultural products, services, resources and professional opportunities are accessed across Nigeria and, ultimately, Africa.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Agriculture is fundamental to economic development, food security, employment and sustainable livelihoods. However, limited market access, post-harvest losses, rising production costs, fragmented supply chains and transportation challenges continue to affect agricultural businesses and communities.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            OgaFarm is designed to bridge these gaps by bringing together farmers and agro-farmers, business buyers, individual and group buyers, diaspora buyers, farm suppliers, local transporters, logistics and shipping companies, farm workers, agricultural consultants and professionals, local markets and strategic business partners.
          </p>
          <div className="mt-8 rounded-2xl border border-leaf/15 bg-white p-6">
            <p className="text-base font-medium leading-relaxed text-ink">
              "At OgaFarm, we are not just building technology. <span className="text-leaf">We are building solutions.</span>"
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="overflow-hidden rounded-3xl">
            <img src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=1200&q=80" alt="African farmer tending crops in a green field" className="h-[340px] w-full object-cover transition duration-700 hover:scale-[1.02] sm:h-[440px] lg:h-full lg:min-h-[560px]" />
          </div>
          <div className="absolute -bottom-6 -left-2 rounded-2xl bg-forest px-6 py-5 text-white shadow-xl sm:-left-6">
            <p className="text-sm font-medium text-white/70">Our purpose</p>
            <p className="mt-1 max-w-[260px] text-base font-semibold leading-snug">Create opportunities, strengthen relationships, and empower communities.</p>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto mt-16 max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="max-w-4xl text-base leading-relaxed text-muted">
            Our approach combines digital innovation, artificial intelligence, commercial connectivity and strategic collaboration to create a more accessible, transparent and efficient agricultural ecosystem. Our purpose extends beyond buying and selling agricultural products. We aim to create opportunities, strengthen commercial relationships, improve market accessibility, facilitate employment and empower agricultural communities.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function VisionMission() {
  const [activeValue, setActiveValue] = useState(0)
  const [focus, setFocus] = useState('vision')
  const [pauseValues, setPauseValues] = useState(false)
  useEffect(() => {
    if (pauseValues) return
    const t = setInterval(() => setActiveValue((v) => (v + 1) % values.length), 2600)
    return () => clearInterval(t)
  }, [pauseValues])

  return (
    <section id="vision" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-lime/20 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-leaf/10 blur-3xl animate-blob-slow" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest/[0.03] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="section-label">02. Our Vision and Mission</span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              A clearer direction for <span className="text-leaf">African agriculture.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              We are building a trusted agricultural ecosystem where innovation, opportunity, and collaboration work together for long-term impact.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <button type="button" onMouseEnter={() => setFocus('vision')} onClick={() => setFocus('vision')} className={"group relative h-full overflow-hidden rounded-[30px] p-8 text-left transition-all duration-500 lg:p-10 " + (focus === 'vision' ? 'bg-forest text-white shadow-[0_24px_60px_rgba(20,77,46,0.28)]' : 'bg-forest/[0.96] text-white/90 hover:shadow-[0_20px_50px_rgba(20,77,46,0.22)]')}>
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/10 blur-2xl transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute bottom-0 right-0 p-8 opacity-10">
                <Eye className="h-28 w-28" />
              </div>
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lime ring-1 ring-white/10 transition duration-300 group-hover:scale-105 group-hover:bg-lime group-hover:text-forest">
                    <Eye className="h-5 w-5" />
                  </div>
                  <span className={"rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition " + (focus === 'vision' ? 'bg-lime/15 text-lime' : 'bg-white/5 text-white/50')}>The Future</span>
                </div>
                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-lime/90">Our Vision</p>
                <p className="mt-4 max-w-xl text-xl leading-relaxed text-white/90 sm:text-[1.7rem] sm:leading-relaxed">
                  To become a leading agricultural technology ecosystem in Africa, transforming agriculture through digital innovation, trusted commercial relationships, professional expertise and sustainable economic opportunities.
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm font-medium text-white/60">
                  <span className={"h-1.5 w-1.5 rounded-full transition-all duration-300 " + (focus === 'vision' ? 'bg-lime scale-125 shadow-[0_0_0_6px_rgba(183,224,106,0.12)]' : 'bg-white/30')} />
                  <span>Guiding where OgaFarm is going</span>
                </div>
              </div>
            </button>
          </Reveal>

          <Reveal delay={120}>
            <button type="button" onMouseEnter={() => setFocus('mission')} onClick={() => setFocus('mission')} className={"group relative h-full overflow-hidden rounded-[30px] border p-8 text-left transition-all duration-500 lg:p-10 " + (focus === 'mission' ? 'border-leaf/25 bg-[#f4f8f1] shadow-[0_20px_55px_rgba(20,77,46,0.10)]' : 'border-line bg-sand/60 hover:border-leaf/20 hover:bg-[#f7f9f4]')}>
              <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-leaf/10 blur-2xl transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute bottom-0 right-0 p-8 opacity-[0.06] text-forest">
                <TrendingUp className="h-28 w-28" />
              </div>
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-leaf ring-1 ring-leaf/10 transition duration-300 group-hover:scale-105 group-hover:bg-forest group-hover:text-lime">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <span className={"rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition " + (focus === 'mission' ? 'bg-leaf/10 text-leaf' : 'bg-white text-muted')}>The Mission</span>
                </div>
                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-leaf">Our Mission</p>
                <p className="mt-4 max-w-xl text-xl leading-relaxed text-ink/85 sm:text-[1.7rem] sm:leading-relaxed">
                  To empower farmers, businesses, agricultural professionals and communities by simplifying access to markets, agricultural resources, transportation, employment and professional services through an integrated technology-driven platform.
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm font-medium text-muted">
                  <span className={"h-1.5 w-1.5 rounded-full transition-all duration-300 " + (focus === 'mission' ? 'bg-leaf scale-125 shadow-[0_0_0_6px_rgba(46,155,90,0.10)]' : 'bg-line')} />
                  <span>How we make the vision real</span>
                </div>
              </div>
            </button>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-10 bg-leaf/50" />
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">Our Core Values</p>
                <span className="h-px w-10 bg-leaf/50" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">The principles behind <span className="text-leaf">every OgaFarm decision.</span></h3>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted">Seven values that shape how we build, partner, and serve the agricultural community.</p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" onMouseLeave={() => setPauseValues(false)}>
            {values.map((v, i) => {
              const Icon = v.icon
              const active = i === activeValue
              return (
                <Reveal key={v.title} delay={i * 70} className={"h-full " + (i === 6 ? 'sm:col-span-2 lg:col-span-3 xl:col-span-1' : '')}>
                  <button
                    type="button"
                    onMouseEnter={() => { setActiveValue(i); setPauseValues(true) }}
                    onClick={() => { setActiveValue(i); setPauseValues(true) }}
                    className={"group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border p-6 text-left transition-all duration-400 " + (active
                      ? 'border-leaf/25 bg-gradient-to-br from-forest to-forest-light text-white shadow-[0_20px_50px_rgba(20,77,46,0.22)] -translate-y-1'
                      : 'border-line bg-white hover:-translate-y-1 hover:border-leaf/25 hover:shadow-[0_18px_40px_rgba(20,77,46,0.08)]')}
                  >
                    <div className={"absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-opacity duration-500 " + (active ? 'bg-lime/20 opacity-100' : 'bg-leaf/10 opacity-0 group-hover:opacity-100')} />
                    <div className="relative flex items-start justify-between gap-3">
                      <div className={"inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 " + (active ? 'bg-lime text-forest shadow-[0_8px_20px_rgba(183,224,106,0.25)]' : 'bg-leaf/10 text-leaf group-hover:bg-forest group-hover:text-lime')}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={"font-display text-2xl font-semibold transition-colors " + (active ? 'text-white/15' : 'text-ink/[0.06] group-hover:text-leaf/15')}>0{i + 1}</span>
                    </div>
                    <h3 className={"mt-6 text-xl font-semibold tracking-tight " + (active ? 'text-white' : 'text-ink')}>{v.title}</h3>
                    <p className={"mt-3 text-sm leading-relaxed " + (active ? 'text-white/72' : 'text-muted')}>{v.text}</p>
                    <div className={"mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 " + (active ? 'text-lime' : 'text-leaf/0 group-hover:text-leaf')}>
                      <span className={"h-px transition-all duration-300 " + (active ? 'w-6 bg-lime' : 'w-0 bg-leaf group-hover:w-5')} />
                      <span>{active ? 'Core value' : 'Explore'}</span>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
function Problems() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? problems : problems.slice(0, 6)
  return (
    <section id="problems" className="bg-sand/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <span className="section-label">03. The Problems We Solve</span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                Real challenges across the <span className="text-leaf">agricultural value chain.</span>
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-muted lg:justify-self-end">
              From market access to logistics, employment to food safety — OgaFarm is built to address the practical barriers that hold agricultural businesses and communities back.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((p, idx) => {
            const Icon = p.icon
            return (
              <Reveal key={p.title} delay={Math.min(idx * 40, 240)}>
                <div className="h-full rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-leaf/20 hover:shadow-[0_10px_30px_rgba(20,77,46,0.06)]">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef6ea] text-forest">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold leading-snug text-ink">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-8 text-center">
          <button onClick={() => setShowAll(v => !v)} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:border-leaf/30 hover:bg-sand">
            {showAll ? 'Show fewer challenges' : `Show all ${problems.length} challenges`}
            <ChevronRight className={`h-4 w-4 transition-transform ${showAll ? '-rotate-90' : 'rotate-90'}`} />
          </button>
        </div>
      </div>
    </section>
  )
}

function Solutions() {
  const [active, setActive] = useState(0)
  const current = solutions[active]
  const Icon = current.icon

  return (
    <section id="solutions" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <span className="section-label">04. Our Solutions</span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            One Platform. Multiple Solutions. <span className="text-leaf">Greater Opportunities.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            OgaFarm brings every part of the agricultural ecosystem together â€” so people can produce, sell, buy, deliver, save and grow in one connected place.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[340px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {solutions.map((s, i) => {
              const SIcon = s.icon
              const isActive = i === active
              return (
                <button key={s.audience} onClick={() => setActive(i)} className={`flex min-w-[240px] items-center gap-3 rounded-xl px-4 py-3.5 text-left transition lg:min-w-0 ${isActive ? 'bg-forest text-white shadow-sm' : 'bg-sand/70 text-ink hover:bg-sand'}`}>
                  <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isActive ? 'bg-white/15 text-lime' : 'bg-white text-forest'}`}>
                    <SIcon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm font-semibold leading-snug">{s.audience}</span>
                </button>
              )
            })}
          </div>

          <div className="overflow-hidden rounded-3xl border border-line bg-cream">
            <div key={active} className="grid h-full lg:grid-cols-2" style={{animation:'fadeUp .45s ease'}}>
              <div className="p-8 lg:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-leaf">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-leaf">{current.audience}</p>
                <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">{current.title}</h3>
                <p className="mt-5 text-base leading-relaxed text-muted">{current.text}</p>
                <a href="#join" onClick={(e)=>{e.preventDefault();scrollTo('join')}} className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-light">
                  Get started <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="relative min-h-[280px]">
                <img src={current.image} alt={current.audience} className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent lg:bg-gradient-to-r" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3">
                  <span className="h-px w-10 bg-leaf/50" />
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">More ways OgaFarm delivers value</p>
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
                  Built on intelligence, trust, <span className="text-leaf">and real impact.</span>
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Beyond the marketplace, OgaFarm adds the intelligence, safeguards, and partnerships that help the whole ecosystem work better.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {moreSolutions.map((m, idx) => {
              const MIcon = m.icon
              const num = String(idx + 1).padStart(2, '0')
              return (
                <Reveal key={m.title} delay={idx * 90} className="h-full">
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-leaf/25 hover:shadow-[0_20px_50px_rgba(20,77,46,0.10)]">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-forest via-leaf to-lime opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute -right-4 -top-2 text-7xl font-bold tracking-tight text-forest/[0.04]">{num}</div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-leaf text-lime shadow-[0_8px_20px_rgba(20,77,46,0.22)] transition duration-300 group-hover:scale-105">
                        <MIcon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-muted">{num}</span>
                    </div>
                    <p className="mt-6 inline-flex w-fit items-center rounded-full bg-[#eef6ea] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-leaf">
                      {m.lead}
                    </p>
                    <h4 className="mt-4 font-display text-[1.6rem] leading-[1.2] font-semibold text-ink">{m.title}</h4>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{m.text}</p>
                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-forest/70 transition-colors group-hover:text-leaf">
                      <span className="h-px w-5 bg-current transition-all duration-300 group-hover:w-8" />
                      <span>OgaFarm ecosystem</span>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
function Consultants() {
  return (
    <section id="consultants" className="bg-[#f6f8f4] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <span className="section-label">05. Agricultural Consultants and Professional Services</span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Connecting agricultural expertise with <span className="text-leaf">real business needs.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted">
            Successful agriculture requires more than access to land, equipment and markets. It also requires knowledge, professional expertise, effective planning and informed decision-making. OgaFarm is designed to connect farmers, agricultural businesses, entrepreneurs and prospective agricultural investors with independent consultants and qualified professionals.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {consultantAreas.map((c) => {
            const Icon = c.icon
            return (
              <div key={c.title} className="hover-glow rounded-2xl border border-line bg-white p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-leaf/15 bg-white p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-leaf">For Agricultural Consultants</p>
            <p className="mt-3 leading-relaxed text-muted">Showcase professional profiles, qualifications, expertise and services; connect with potential clients, receive enquiries, establish business relationships and expand professional visibility.</p>
          </div>
          <div className="rounded-2xl border border-leaf/15 bg-white p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-leaf">For Farmers and Agricultural Businesses</p>
            <p className="mt-3 leading-relaxed text-muted">Discover relevant expertise and connect with specialists who can support agricultural planning, operational improvement and business development.</p>
          </div>
        </div>

        <div className="mt-8">
          <a href="#join" onClick={(e)=>{e.preventDefault();scrollTo('join')}} className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-light">
            Join as a Consultant <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Leadership() {
  return (
    <section id="leadership" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[420px_1fr] lg:items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#dfe8d8]">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80" alt="Executive leadership portrait placeholder" className="h-full w-full object-cover object-top grayscale-[15%]" />
            </div>
            <div className="absolute -bottom-5 right-6 rounded-2xl bg-white px-6 py-4 shadow-lg ring-1 ring-black/5">
              <p className="font-display text-xl font-semibold text-ink">Uche O. Boniface</p>
              <p className="mt-0.5 text-sm font-medium text-leaf">Executive Director, OgaFarm</p>
            </div>
          </div>

          <div>
            <span className="section-label">06. Executive Leadership</span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Meet Our <span className="text-leaf">Executive Director.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Uche O. Boniface is an Information Technology professional with a passion for digital innovation, business transformation and developing technology-driven solutions to real-world challenges.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              As Executive Director of OgaFarm, she is championing the development of an integrated agricultural technology ecosystem designed to improve market accessibility, strengthen commercial relationships and create sustainable economic opportunities.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Her vision is to leverage technology to address critical agricultural challenges, including limited market access, post-harvest losses, fragmented supply chains, procurement difficulties, employment gaps and transportation barriers.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Through innovation, strategic collaboration and responsible technology adoption, she is committed to empowering agricultural entrepreneurs, strengthening food supply chains and contributing to sustainable economic development across Nigeria and Africa.
            </p>

            <div className="mt-8 border-l-2 border-lime pl-6">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-leaf">Leadership Vision</p>
              <p className="mt-2 text-xl font-medium leading-relaxed text-ink">
                Building technology that connects people, solves meaningful problems, creates opportunities and improves livelihoods.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function Partners() {
  const featuredPartners = [
    {
      name: 'SwiftPort Express',
      logo: '/partners/swiftport-express.png',
      tag: 'Logistics Partner',
      desc: 'Strategic logistics partner supporting access to domestic and international logistics, cargo transportation and shipping services for agricultural products and other eligible goods.',
    },
    {
      name: 'De-young Comprehensive College',
      logo: '/partners/deyoung-comprehensive-college.png',
      tag: 'Education Partner',
      desc: "Offering discounts to farmers' children as a partnership with OgaFarm — supporting the families behind our food systems.",
    },
    {
      name: 'Noli Kitchen',
      logo: '/partners/noli-kitchen.png',
      tag: 'Food Partner',
      desc: 'A proud partner of OgaFarm, supporting the connection between quality agricultural produce and food businesses.',
    },
  ]

  return (
    <section id="partners" className="bg-forest py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 w-full">
          <span className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-lime">
            <span className="h-[2px] w-7 rounded-full bg-lime" /> 07. Strategic Partnerships
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Building stronger connections. <span className="text-lime">Creating greater value.</span>
          </h2>
          <p className="mt-6 w-full text-lg leading-relaxed text-white/75">
            At OgaFarm, we believe sustainable agricultural transformation requires meaningful collaboration across industries. Our strategic partnership programme brings together organizations that share our commitment to innovation, economic empowerment, agricultural development and improved livelihoods.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex h-full flex-col rounded-3xl bg-white p-8 text-ink lg:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-leaf">Exclusive Member Benefits Programme</p>
            <p className="mt-4 leading-relaxed text-muted">
              Through participating strategic partners, OgaFarm aims to provide eligible subscribed farmers and farm suppliers with access to exclusive discounts, commercial offers and value-added services.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Our objective is to create value beyond agricultural transactions by supporting the business operations, personal needs and economic well-being of our members. Partner offers are subject to eligibility, availability and applicable programme terms.
            </p>
            <div className="mt-6 rounded-xl bg-sand p-4">
              <p className="text-sm font-medium text-ink">Become an OgaFarm Strategic Partner</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">We invite businesses, organizations and institutions to collaborate with us in building a more connected, innovative and sustainable agricultural ecosystem. Together, we can create meaningful commercial opportunities, strengthen agricultural businesses and contribute to improved livelihoods.</p>
            </div>
            <div className="mt-auto pt-8">
              <a href="mailto:marketing@farmoga.com?subject=Strategic%20Partnership%20Enquiry%20-%20OgaFarm" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-light">
                Become a Strategic Partner <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-sm text-muted">Partnership enquiries: <a className="font-medium text-leaf underline decoration-leaf/30 underline-offset-2" href="mailto:marketing@farmoga.com">marketing@farmoga.com</a></p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredPartners.map((p, idx) => {
              const featured = p.name === 'SwiftPort Express'
              return (
                <div key={p.name} className={"group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-lime/25 hover:bg-white/[0.1] hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)] " + (featured ? 'md:col-span-2' : '')}>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className={(featured ? "grid md:grid-cols-[320px_1fr]" : "flex flex-col") + " h-full"}>
                    <div className={"relative overflow-hidden bg-[#f6f7f4] " + (featured ? "min-h-[220px] md:min-h-full" : "h-[220px]")}>
                      <img src={p.logo} alt={p.name + ' logo'} className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.04]" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-col justify-center p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-lime">{p.tag}</span>
                        <span className="text-[11px] font-medium text-white/35">0{idx + 1}</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-white">{p.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/68">{p.desc}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Partnership Opportunities</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {partnerCategories.map((c) => (
              <span key={c} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
function Contact() {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', country: '', state: '', category: 'General enquiry', message: '', privacy: false,
  })
  const [status, setStatus] = useState(null)

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const mailboxFor = (category) => {
    const c = category.toLowerCase()
    if (c.includes('partner') || c.includes('marketing')) return 'marketing@farmoga.com'
    if (c.includes('support')) return 'support@farmoga.com'
    if (c.includes('privacy')) return 'privacy@farmoga.com'
    return 'info@farmoga.com'
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.privacy) { setStatus({ type: 'error', msg: 'Please acknowledge the privacy notice before submitting.' }); return }
    const to = mailboxFor(form.category)
    const subject = encodeURIComponent(`OgaFarm Enquiry: ${form.category} â€” ${form.fullName}`)
    const body = encodeURIComponent(
      `Full name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCountry: ${form.country}\nState/Province: ${form.state}\nEnquiry category: ${form.category}\n\nMessage:\n${form.message}\n\nPrivacy notice acknowledged: Yes`
    )
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setStatus({ type: 'ok', msg: `Your email draft has been opened for ${to}. If it didn't open, please email us directly.` })
  }

  return (
    <section id="contact" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="section-label">08. Contact Us</span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Let's build the future of <span className="text-leaf">agriculture</span> together.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Whether you are a farmer, business buyer, farm supplier, transporter, logistics company, farm worker, agricultural consultant, individual buyer or prospective strategic partner, we would love to hear from you.
            </p>

            <div className="mt-8 space-y-4">
              <ContactRow icon={Mail} label="General enquiries" value="info@farmoga.com" href="mailto:info@farmoga.com" />
              <ContactRow icon={Mail} label="Customer support" value="support@farmoga.com" href="mailto:support@farmoga.com" />
              <ContactRow icon={Handshake} label="Marketing & strategic partnerships" value="marketing@farmoga.com" href="mailto:marketing@farmoga.com" />
              <ContactRow icon={ShieldCheck} label="Privacy and data protection" value="privacy@farmoga.com" href="mailto:privacy@farmoga.com" />
              <ContactRow icon={Phone} label="WhatsApp (text only)" value="+234 810 358 9159" href="https://wa.me/2348103589159" />
              <ContactRow icon={Globe} label="Official website" value="www.farmoga.com" href="https://www.farmoga.com" />
            </div>


            <div className="mt-8">
              <p className="text-sm font-semibold text-ink">Connect with us</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <SocialLink href="https://www.facebook.com/theogaFarm" label="Facebook" icon={FacebookIcon} />
                <SocialLink href="https://www.instagram.com/ogafaam" label="Instagram" icon={InstagramIcon} />
                <SocialLink href="https://www.tiktok.com/@ogafarm0" label="TikTok" icon={TikTokIcon} />
                <SocialLink href="https://www.x.com/OgaFaam" label="X" icon={XIcon} />
                <SocialLink href="https://www.youtube.com/@OgaFaam" label="YouTube" icon={YoutubeIcon} />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 shadow-[0_8px_30px_rgba(20,77,46,0.04)] lg:p-9">
            <h3 className="text-2xl font-semibold tracking-tight text-ink">Send us a message</h3>
            <p className="mt-2 text-sm text-muted">Fill out the form and we'll route your enquiry to the right team.</p>
            <form onSubmit={onSubmit} className="mt-7 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="fullName" value={form.fullName} onChange={onChange} required placeholder="Your full name" />
                <Field label="Email address" name="email" type="email" value={form.email} onChange={onChange} required placeholder="you@example.com" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Phone number" name="phone" value={form.phone} onChange={onChange} placeholder="+234..." />
                <Field label="Country" name="country" value={form.country} onChange={onChange} placeholder="Country" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="State or province" name="state" value={form.state} onChange={onChange} placeholder="State or province" />
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Enquiry category</span>
                  <select name="category" value={form.category} onChange={onChange} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/10">
                    {contactCategories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Message</span>
                <textarea name="message" value={form.message} onChange={onChange} required rows={5} placeholder="Tell us how we can help..." className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/10" />
              </label>
              <label className="flex items-start gap-3 text-sm text-muted">
                <input type="checkbox" name="privacy" checked={form.privacy} onChange={onChange} className="mt-0.5 h-4 w-4 rounded border-line text-leaf accent-[#1e6b40]" />
                <span>I acknowledge the privacy notice and consent to OgaFarm processing my information to respond to this enquiry.</span>
              </label>
              {status && (
                <p className={`rounded-xl px-4 py-3 text-sm ${status.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-[#eef6ea] text-forest'}`}>{status.msg}</p>
              )}
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-light sm:w-auto">
                Submit Enquiry <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-line bg-sand/50 p-6">
              <p className="text-sm font-semibold text-ink">Corporate office</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Chatpliance Inc., 1025 King Street, Unit 107,<br />Cambridge, Ontario N3H 3P5, Canada</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type='text', value, onChange, placeholder, required }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}{required && <span className="text-leaf"> *</span>}</span>
      <input type={type} name={name} value={value} onChange={onChange} required={required} placeholder={placeholder} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-leaf focus:ring-2 focus:ring-leaf/10" />
    </label>
  )
}

function ContactRow({ icon: Icon, label, value, href }) {
  return (
    <a href={href} className="group flex items-start gap-4 rounded-xl p-2 -mx-2 transition hover:bg-white/70">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-xs font-medium uppercase tracking-wide text-muted">{label}</span>
        <span className="mt-0.5 block text-sm font-medium text-ink group-hover:text-leaf">{value}</span>
      </span>
    </a>
  )
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}
function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.04.88.1V9.01a6.33 6.33 0 0 0-.88-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.16 8.16 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.02-.06z"/>
    </svg>
  )
}
function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
    </svg>
  )
}
function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.848 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
    </svg>
  )
}
function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}
function SocialLink({ href, label, icon: Icon }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink/70 transition hover:border-leaf/30 hover:text-leaf">
      <Icon className="h-4.5 w-4.5" />
    </a>
  )
}
function Join() {
  return (
    <section id="join" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label justify-center before:hidden">
            <span className="inline-block h-[2px] w-7 rounded-full bg-leaf" /> Join the OgaFarm Ecosystem <span className="inline-block h-[2px] w-7 rounded-full bg-leaf" />
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Whether you grow, supply, buy, transport, advise or work â€” <span className="text-leaf">there's a place for you.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            OgaFarm is designed to connect you with opportunities across the agricultural value chain.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {registrationOptions.map((opt) => (
            <a
              key={opt}
              href={`mailto:info@farmoga.com?subject=${encodeURIComponent(`Registration of Interest â€” ${opt}`)}&body=${encodeURIComponent(`Hello OgaFarm team,\n\nI would like to register my interest as a ${opt}.\n\nFull name:\nPhone number:\nLocation:\n\nThank you.`)}`}
              className="group flex items-center justify-between rounded-2xl border border-line bg-cream/60 px-6 py-5 text-left transition hover:-translate-y-0.5 hover:border-leaf/30 hover:bg-white hover:shadow-[0_8px_30px_rgba(20,77,46,0.06)]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </span>
                <span className="text-base font-semibold text-ink">{opt}</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted transition group-hover:translate-x-0.5 group-hover:text-leaf" />
            </a>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">
          Select a pathway to register your interest. OgaFarm's services and platform capabilities are being introduced in phases, and our team will follow up with the right next steps.
        </p>
      </div>
    </section>
  )
}

function Footer() {
  const footerPartners = [
    { name: 'SwiftPort Express', logo: '/partners/swiftport-express.png' },
    { name: 'De-young Comprehensive College', logo: '/partners/deyoung-comprehensive-college.png' },
    { name: 'Noli Kitchen', logo: '/partners/noli-kitchen.png' },
  ]
  return (
    <footer className="bg-[#0c2a1a] text-white">
      <div className="border-b border-white/10 bg-[#0f2f1d]">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Our Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {footerPartners.map((p) => (
              <div key={p.name} className="group h-16 w-[180px] overflow-hidden rounded-xl bg-[#f6f7f4] shadow-sm ring-1 ring-white/10">
                <img src={p.logo} alt={p.name + ' logo'} className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.7fr_0.7fr_0.9fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime/15 text-lime">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xl font-bold tracking-tight">OgaFarm</span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">Your Farm. Your Market.</span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-white/75">
              Connecting Agriculture. Creating Opportunities. Improving Livelihoods.
            </p>
            <p className="mt-4 text-sm text-white/55">
              An agricultural technology initiative developed under Chatpliance Inc.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SocialLinkDark href="https://www.facebook.com/theogaFarm" label="Facebook" icon={FacebookIcon} />
              <SocialLinkDark href="https://www.instagram.com/ogafaam" label="Instagram" icon={InstagramIcon} />
              <SocialLinkDark href="https://www.tiktok.com/@ogafarm0" label="TikTok" icon={TikTokIcon} />
              <SocialLinkDark href="https://www.x.com/OgaFaam" label="X" icon={XIcon} />
              <SocialLinkDark href="https://www.youtube.com/@OgaFaam" label="YouTube" icon={YoutubeIcon} />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Company</p>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              {[['About Us','#about'],['Solutions','#solutions'],['Consultants','#consultants'],['Partners','#partners'],['Contact Us','#contact']].map(([label,href]) => (
                <li key={label}><a href={href} onClick={(e)=>{e.preventDefault();scrollTo(href.replace('#',''))}} className="transition hover:text-white">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Get Involved</p>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              {[['Join as a Farmer','#join'],['Join as a Buyer','#join'],['Join as a Supplier','#join'],['Join as a Transporter','#join'],['Join as a Consultant','#consultants']].map(([label,href]) => (
                <li key={label}><a href={href} onClick={(e)=>{e.preventDefault();scrollTo(href.replace('#',''))}} className="transition hover:text-white">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              <li><a href="mailto:info@farmoga.com" className="transition hover:text-white">info@farmoga.com</a></li>
              <li><a href="mailto:support@farmoga.com" className="transition hover:text-white">support@farmoga.com</a></li>
              <li><a href="https://wa.me/2348103589159" className="transition hover:text-white">WhatsApp: +234 810 358 9159</a></li>
              <li className="pt-1 leading-relaxed text-white/50">Chatpliance Inc., 1025 King Street, Unit 107, Cambridge, Ontario N3H 3P5, Canada</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="max-w-5xl text-xs leading-relaxed text-white/45">
            OgaFarm's services and platform capabilities are being introduced in phases as part of our ongoing commitment to building a comprehensive agricultural ecosystem. Services, professional engagements and partner benefits are subject to applicable terms, eligibility and availability.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
              <span className="cursor-default">Privacy Policy</span>
              <span className="cursor-default">Terms and Conditions</span>
              <span className="cursor-default">Cookie Policy</span>
              <span className="cursor-default">Trust and Safety</span>
              <a href="#contact" onClick={(e)=>{e.preventDefault();scrollTo('contact')}} className="transition hover:text-white">Contact Us</a>
            </div>
            <p className="text-xs text-white/45">&copy; OgaFarm. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLinkDark({ href, label, icon: Icon }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-lime/40 hover:text-lime">
      <Icon className="h-4 w-4" />
    </a>
  )
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/2348103589159"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp (text only)"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    </a>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-24 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-forest shadow-md transition-all hover:-translate-y-0.5 hover:border-leaf/30 hover:text-leaf ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m18 15-6-6-6 6"/></svg>
    </button>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main>
        <Hero />
        <MarqueeStrip />
        <About />
        <VisionMission />
        <Problems />
        <Solutions />
        <Consultants />
        <Leadership />
        <Partners />
        <Join />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </div>
  )
}

