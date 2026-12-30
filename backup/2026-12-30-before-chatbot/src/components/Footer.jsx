import { Socials } from './BrandIcons.jsx'
import { WHATSAPP, featuredPartners } from '../data.js'

const company = [['About Us', '#about'], ['Solutions', '#solutions'], ['Consultants', '#consultants'], ['Partners', '#partners'], ['Contact Us', '#contact']]
const involved = [['Farmer', 'Farmer'], ['Buyer', 'Business Buyer'], ['Supplier', 'Farm Supplier'], ['Transporter', 'Transporter'], ['Consultant', 'Consultant']]
const link = 'inline-block py-1.5 text-left text-white/75 underline-offset-4 hover:text-white hover:underline'

export default function Footer({ joinAs }) {
  return (
    <footer className="bg-forest-dark text-white">
      <div className="wrap py-14 lg:py-20">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Our Partners</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {featuredPartners.map((p) => <li key={p.name} className="h-32 rounded-2xl p-4 sm:h-44 sm:p-5" style={{ background: p.logoBg }}><img src={p.logo} alt={`${p.name} logo`} loading="lazy" className="h-full w-full object-contain" /></li>)}
          </ul>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1fr]">
          <div>
            <img src="/brand/logo-full.webp" alt="OgaFarm. Your Farm. Your Market." width="640" height="589" loading="lazy" className="h-auto w-52 rounded-2xl bg-white p-3" />
            <p className="mt-5 max-w-sm text-lg leading-relaxed">Connecting Agriculture. Creating Opportunities. Improving Livelihoods.</p>
            <p className="mb-6 mt-3 max-w-sm text-white/70">An agricultural technology initiative developed under Chatpliance Inc.</p>
            <Socials dark />
          </div>
          <div>
            <h3 className="mb-2 font-bold">Company</h3>
            <ul>{company.map(([label, href]) => <li key={label}><a href={href} className={link}>{label}</a></li>)}</ul>
          </div>
          <div>
            <h3 className="mb-2 font-bold">Get Involved</h3>
            <ul>{involved.map(([label, role]) => <li key={label}><button type="button" onClick={() => joinAs(role)} className={link}>Join as a {label}</button></li>)}</ul>
          </div>
          <div>
            <h3 className="mb-2 font-bold">Contact</h3>
            <ul>
              <li><a href="mailto:info@farmoga.com" className={link}>info@farmoga.com</a></li>
              <li><a href="mailto:support@farmoga.com" className={link}>support@farmoga.com</a></li>
              <li><a href={WHATSAPP} className={link}>WhatsApp: +234 810 358 9159</a></li>
              <li className="pt-2 leading-relaxed text-white/70">Chatpliance Inc., 1025 King Street, Unit 107, Cambridge, Ontario N3H 3P5, Canada</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 border-t border-white/15 pt-8 text-sm text-white/70">
          <p className="max-w-4xl leading-relaxed">OgaFarm's services and platform capabilities are being introduced in phases as part of our ongoing commitment to building a comprehensive agricultural ecosystem. Services, professional engagements and partner benefits are subject to applicable terms, eligibility and availability.</p>
          {/* Policy names are plain text until the real pages exist. */}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 pr-32">
            <span>Privacy Policy</span><span>Terms and Conditions</span><span>Cookie Policy</span><span>Trust and Safety</span>
            <span>&copy; OgaFarm. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
