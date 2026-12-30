import { useState } from 'react'
import { Globe, Handshake, Mail, Megaphone, Phone, Send, ShieldCheck } from 'lucide-react'
import { Socials } from '../components/BrandIcons.jsx'
import { SproutHeading } from '../motion.jsx'
import { openEmail } from '../gmail.js'
import { MARKETING_EMAIL, PARTNERSHIP_EMAIL, WHATSAPP, contactCategories } from '../data.js'

const channels = [
  [Mail, 'General enquiries', 'info@farmoga.com', 'mailto:info@farmoga.com'],
  [Mail, 'Customer support', 'support@farmoga.com', 'mailto:support@farmoga.com'],
  [Handshake, 'Strategic partnerships', PARTNERSHIP_EMAIL, `mailto:${PARTNERSHIP_EMAIL}`],
  [Megaphone, 'Marketing', MARKETING_EMAIL, `mailto:${MARKETING_EMAIL}`],
  [ShieldCheck, 'Privacy and data protection', 'privacy@farmoga.com', 'mailto:privacy@farmoga.com'],
  [Phone, 'WhatsApp (text only)', '+234 810 358 9159', WHATSAPP],
  [Globe, 'Official website', 'www.farmoga.com', 'https://www.farmoga.com'],
]
const mailboxFor = (category) => {
  const c = category.toLowerCase()
  if (c.includes('partner')) return PARTNERSHIP_EMAIL
  if (c.includes('support')) return 'support@farmoga.com'
  return 'info@farmoga.com'
}
// Fields listed here are mandatory. Keep them in page order: the first one with a problem gets the focus.
const checks = {
  fullName: (v) => (v.trim() ? '' : 'Enter your full name.'),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter an email address like you@example.com.'),
  phone: (v) => (/^\+?[\d\s().-]+$/.test(v.trim()) && /^\d{7,15}$/.test(v.replace(/\D/g, '')) ? '' : 'Enter a phone number with its country code, like +234 801 234 5678.'),
  country: (v) => (v.trim() ? '' : 'Enter your country.'),
  message: (v) => (v.trim() ? '' : 'Write a short message.'),
  privacy: (v) => (v ? '' : 'Tick this box to continue.'),
}

function Field({ label, name, form, errors, bind, as: Tag = 'input', ...rest }) {
  const error = errors[name]
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}{checks[name] ? <span aria-hidden="true" className="text-clay"> *</span> : <span className="font-normal text-muted"> (optional)</span>}</label>
      <Tag id={name} name={name} value={form[name]} {...bind} required={Boolean(checks[name])} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${name}-error` : undefined} className="field-input" {...rest} />
      {error && <p id={`${name}-error`} className="mt-1.5 font-medium text-clay">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', country: '', state: '', category: 'General enquiry', message: '', privacy: false })
  const [errors, setErrors] = useState({})
  const [sentTo, setSentTo] = useState(null)
  const mailbox = mailboxFor(form.category)

  const valueOf = (t) => (t.type === 'checkbox' ? t.checked : t.value)
  const bind = {
    onChange: ({ target: t }) => {
      setForm((f) => ({ ...f, [t.name]: valueOf(t) }))
      if (errors[t.name]) setErrors((e) => ({ ...e, [t.name]: checks[t.name](valueOf(t)) }))
    },
    onBlur: ({ target: t }) => { if (checks[t.name] && valueOf(t)) setErrors((e) => ({ ...e, [t.name]: checks[t.name](valueOf(t)) })) },
  }
  const props = { form, errors, bind }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = Object.fromEntries(Object.entries(checks).map(([k, check]) => [k, check(form[k])]))
    setErrors(found)
    const first = Object.keys(found).find((k) => found[k])
    if (first) { setSentTo(null); document.getElementById(first).focus(); return }
    const subject = encodeURIComponent(`OgaFarm Enquiry: ${form.category} - ${form.fullName}`)
    const body = encodeURIComponent(`Full name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCountry: ${form.country}\nState/Province: ${form.state}\nEnquiry category: ${form.category}\n\nMessage:\n${form.message}\n\nPrivacy notice acknowledged: Yes`)
    openEmail(`mailto:${mailbox}?subject=${subject}&body=${body}`)
    setSentTo(mailbox)
  }

  return (
    <section id="contact" className="bg-mist py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SproutHeading className="title text-forest-dark">Let's build the future of agriculture together.</SproutHeading>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Whether you are a farmer, business buyer, farm supplier, transporter, logistics company, farm worker, agricultural consultant, individual buyer or prospective strategic partner, we would love to hear from you.</p>
          <ul className="mt-8">
            {channels.map(([Icon, label, value, href]) => (
              <li key={value}>
                <a href={href} className="group -mx-4 flex items-center gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-white">
                  <Icon className="h-6 w-6 shrink-0 text-leaf transition-transform duration-300 ease-grow group-hover:scale-120" strokeWidth={1.75} />
                  <span><span className="block text-muted">{label}</span><span className="block text-lg font-semibold">{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mb-3 mt-8 font-semibold">Connect with us</p>
          <Socials />
        </div>

        <div>
          <div className="rounded-3xl bg-white p-6 sm:p-9">
            <h3 className="font-display text-3xl font-bold tracking-tight">Send us a message</h3>
            <p className="mt-2 text-muted">Fields marked <span className="font-semibold text-clay">*</span> are mandatory.</p>
            <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="fullName" autoComplete="name" {...props} />
                <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" {...props} />
                <Field label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="+234..." {...props} />
                <Field label="Country" name="country" autoComplete="country-name" {...props} />
                <Field label="State or province" name="state" autoComplete="address-level1" {...props} />
                <div>
                  <label htmlFor="category" className="mb-1.5 block font-semibold">Enquiry category</label>
                  <select id="category" name="category" value={form.category} {...bind} className="field-input">
                    {contactCategories.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <Field label="Message" name="message" as="textarea" rows={5} {...props} />
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-muted">
                  <input type="checkbox" id="privacy" name="privacy" checked={form.privacy} {...bind} aria-invalid={errors.privacy ? 'true' : undefined} aria-describedby={errors.privacy ? 'privacy-error' : undefined} className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
                  <span>I acknowledge the privacy notice and consent to OgaFarm processing my information to respond to this enquiry.</span>
                </label>
                {errors.privacy && <p id="privacy-error" className="mt-1.5 font-medium text-clay">{errors.privacy}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <button type="submit" className="btn btn-dark">Submit Enquiry <Send className="h-4 w-4" /></button>
                <p className="text-muted">Goes to <span key={mailbox} className="swap inline-block font-semibold text-ink">{mailbox}</span></p>
              </div>
              <div role="status">{sentTo && <p className="swap rounded-xl bg-lime/40 px-4 py-3">Your message to {sentTo} is ready in Gmail. Press Send there to reach us. If Gmail didn't open, please write to us directly.</p>}</div>
            </form>
          </div>
          <div className="mt-3 rounded-3xl bg-forest-dark p-6 text-white sm:px-9">
            <h3 className="font-semibold">Corporate office</h3>
            <address className="mt-1 not-italic leading-relaxed text-white/80">Chatpliance Inc., 1025 King Street, Unit 107,<br />Cambridge, Ontario N3H 3P5, Canada</address>
          </div>
        </div>
      </div>
    </section>
  )
}
