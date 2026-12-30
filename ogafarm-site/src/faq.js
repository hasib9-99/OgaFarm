// Questions and answers for the OgaFarm assistant (components/Assistant.jsx). Muse gets these as its facts
// (server/chat.js). They are also matched directly when Muse is not set up or cannot answer.
// DRAFT: written only from the website text. Uche still has to approve them.
//   keys   extra words people may use, and "exact phrases" in the phrases list (these count more)
//   action a button under the answer: { go: section id } | { role: join role } | { solution: index } | { href }
import { PARTNERSHIP_EMAIL, WHATSAPP, stores } from './data.js'

const whatsapp = { label: 'Chat on WhatsApp', href: WHATSAPP }

export const faqs = [
  { q: 'What is OgaFarm?', keys: 'about mission purpose platform explain country operate', phrases: ['do you sell', 'what do you do', 'what does ogafarm do', 'tell me about', 'about ogafarm', 'how does it work', 'how does ogafarm work'],
    a: 'OgaFarm is an agricultural technology platform for Nigeria and, ultimately, Africa. It is designed to connect farmers with buyers, farm suppliers, transporters, logistics companies, farm workers, consultants and partners.', action: { label: 'Read about OgaFarm', go: 'about' } },
  { q: 'Who can join OgaFarm?', keys: 'eligible member', phrases: ['who can', 'who is it for', 'can i join'],
    a: 'Farmers, business buyers, individual or group buyers, farm suppliers, transporters, logistics companies, farm workers, consultants and strategic partners.', action: { label: 'Choose your role', go: 'join' } },
  { q: 'How do I register?', keys: 'register registration join signup account enrol', phrases: ['sign up', 'get started', 'create an account', 'how to join'],
    a: stores.length ? 'Choose your role in the Join section, then download the app and register there. You can also register by email.' : 'Choose your role in the Join section, then select "Register interest by email". Gmail opens with a message for you to complete and send. Our team will follow up with the next steps.', action: { label: 'Go to Join', go: 'join' } },
  { q: 'Is the OgaFarm app available?', keys: 'app download android iphone ios launch playstore', phrases: ['google play', 'app store', 'mobile app', 'when will you launch'],
    a: stores.length ? 'Yes. You can download the OgaFarm app from the Join section.' : 'The app is coming soon. We have not announced a date. Register your interest and we will tell you when you can download it.', action: { label: stores.length ? 'Get the app' : 'Register my interest', role: 'Farmer' } },
  { q: 'How much does OgaFarm cost?', keys: 'cost price fee free pay subscription charge money plan trial', phrases: ['how much', 'is it free', 'free for', 'registration free', 'have to pay', 'pay to join', 'pay to register'],
    a: 'Registration is free for business buyers and local transporters. Subscription prices for other members have not been announced yet. Contact us for the latest information.', action: whatsapp },
  { q: 'How can farmers sell on OgaFarm?', keys: 'farmer sell produce crop storefront harvest listing market tomato maize yam cassava rice customer', phrases: ['find customers', 'sell my', 'i am a farmer'],
    a: 'Farmers will be able to use a digital storefront to list products, set prices and quantities, share harvest schedules, and receive buyer requests and quotations.', action: { label: 'Join as a Farmer', role: 'Farmer' } },
  { q: 'Can my business buy from farmers?', keys: 'business school buy buyer restaurant hotel supermarket bakery wholesale processor caterer source procurement', phrases: ['business buyer', 'buy in bulk'],
    a: 'Yes. OgaFarm is designed to help restaurants, hotels, supermarkets, wholesalers and other businesses find farmers, buy in bulk, compare quotations and coordinate delivery. Registration for business buyers is free.', action: { label: 'Join as a Business Buyer', role: 'Business Buyer' } },
  { q: 'Can individuals or groups buy together?', keys: 'individual group household community cooperative family together share personal', phrases: ['want to buy', 'buy together', 'group buying', 'for my family', 'for my home'],
    a: 'Yes. Individuals, households, communities and cooperatives can combine their orders to reach bulk quantities and negotiate better prices.', action: { label: 'Join as a buyer', role: 'Individual or Group Buyer' } },
  { q: 'I live abroad. Can I buy food for family in Nigeria?', keys: 'abroad diaspora overseas foreign uk usa canada relatives', phrases: ['live abroad', 'live outside', 'outside nigeria', 'family in nigeria', 'back home'],
    a: 'Supporting people abroad who buy farm products for loved ones at home is part of the OgaFarm vision. Register as an individual buyer and our team will tell you what is available.', action: { label: 'Join as a buyer', role: 'Individual or Group Buyer' } },
  { q: 'What can farm suppliers offer?', keys: 'supplier supply seed fertilizer fertiliser feed chick machinery tractor tool equipment irrigation', phrases: ['farm supplier', 'sell seeds', 'sell fertilizer'],
    a: 'Farm suppliers can show seeds, fertilizers, feed, day-old chicks, machinery, tools, irrigation equipment and veterinary supplies, then receive enquiries and send quotations.', action: { label: 'Join as a Farm Supplier', role: 'Farm Supplier' } },
  { q: 'How does delivery work?', keys: 'deliver delivery transport transporter driver truck van motorcycle tricycle vehicle track lorry', phrases: ['i have a truck', 'i have a van', 'local transport'],
    a: 'OgaFarm is designed to connect farms and buyers with local transporters, from motorcycles to large trucks, with quotations, scheduling, tracking and delivery confirmation. Local transporter registration is free.', action: { label: 'Join as a Transporter', role: 'Transporter' } },
  { q: 'Do you support international shipping?', keys: 'international ship shipping export cargo logistic import freight border', phrases: ['logistics company', 'other countries', 'ship to'],
    a: 'OgaFarm is designed to connect agricultural businesses with commercial logistics companies for domestic and international cargo. Swiftport Express is our logistics partner.', action: { label: 'See logistics', solution: 6 } },
  { q: 'Can I find farm work or hire workers?', keys: 'job work worker hire employ employment recruit vacancy career labour', phrases: ['farm work', 'need workers', 'workers for', 'looking for a job', 'find a job'],
    a: 'OgaFarm is designed to help people find farm jobs and to help farms recruit general and skilled workers, supervisors, equipment operators and drivers.', action: { label: 'Join as a Farm Worker', role: 'Farm Worker' } },
  { q: 'Can I get advice from a consultant?', keys: 'consultant consult advice advise expert agronomist vet veterinary training specialist soil pest disease', phrases: ['should i use', 'should i plant', 'how to grow', 'how do i grow', 'an expert', 'become a consultant', 'i am a consultant'],
    a: 'OgaFarm is designed to connect you with independent consultants in areas such as crop production, livestock, animal health, engineering, food safety and agribusiness. I cannot give farming or veterinary advice myself.', action: { label: 'See consultancy areas', go: 'consultants' } },
  { q: 'How do I become a partner?', keys: 'partner partnership sponsor collaborate collaboration', phrases: ['strategic partner', 'work with you', 'partner with'],
    a: `We welcome businesses, organizations and institutions. Email ${PARTNERSHIP_EMAIL} and tell us how you would like to work together.`, action: { label: 'Email the partnership team', href: `mailto:${PARTNERSHIP_EMAIL}?subject=Strategic%20Partnership%20Enquiry%20-%20OgaFarm` } },
  { q: 'Who are your partners?', keys: 'swiftport noli kitchen luzingu deyoung college', phrases: ['who are your partners', 'your partners', 'de-young'],
    a: 'Swiftport Express (logistics), De-Young Comprehensive College (education) and Noli Kitchen (food). A partnership with Luzingu (AI e-commerce) is proposed.', action: { label: 'See our partners', go: 'partners' } },
  { q: 'What are the current market prices?', keys: '', phrases: ['market price', 'price today', 'today price', 'prices today', ...['maize', 'rice', 'tomato', 'yam', 'cassava', 'fertilizer', 'beans', 'pepper'].map((x) => `price of ${x}`)],
    a: 'I cannot give live market prices. Farmers and suppliers will set their own prices on OgaFarm, and buyers can ask for quotations.', action: whatsapp },
  { q: 'What benefits do members get?', keys: 'benefit discount offer reward perk', phrases: ['member benefits'],
    a: 'The programme aims to give eligible subscribed farmers and farm suppliers access to partner discounts, offers and services. Offers depend on eligibility, availability and the programme terms.', action: { label: 'See member benefits', go: 'partners' } },
  { q: 'How does OgaFarm keep people safe?', keys: 'safe safety trust verify verification scam fraud secure security dispute legit genuine payment', phrases: ['can i trust', 'is it safe', 'is it real', 'is this a scam'],
    a: 'The OgaFarm framework includes user, business and vehicle verification, secure payments through payment providers, delivery confirmed by the buyer, reviews and a dispute process.', action: { label: 'See our solutions', go: 'solutions' } },
  { q: 'What happens to my personal information?', chatOnly: true, // describes the built-in answers; Muse has its own text
    keys: 'privacy data personal information delete gdpr policy terms', phrases: ['privacy policy', 'my data', 'my information', 'terms and conditions'],
    a: 'This chat is not sent or stored: it stays on this page and disappears when you close or refresh it. For any privacy question, email privacy@farmoga.com.', action: { label: 'Email the privacy team', href: 'mailto:privacy@farmoga.com' } },
  { q: 'Who runs OgaFarm?', keys: 'owner founder director ceo team leader uche boniface vanessa mahelia tosin chatpliance company', phrases: ['registered with', 'who runs', 'who owns', 'who is behind', 'who founded'],
    a: 'OgaFarm is developed under Chatpliance Inc., Canada. Uche O. Boniface is the Founder and Executive Director.', action: { label: 'Meet the team', go: 'leadership' } },
  { q: 'How do I contact OgaFarm?', keys: 'contact email call whatsapp human person address office support complaint speak refund', phrases: ['talk to someone', 'speak to', 'real person', 'where are you located', 'customer service', 'phone number', 'your phone', 'need help', 'money back'],
    a: 'Send a WhatsApp text to +234 810 358 9159, email info@farmoga.com, or email support@farmoga.com if you need help. Our corporate office is in Cambridge, Ontario, Canada.', action: whatsapp },
]

// Every button, by its label. Muse can only choose from these.
export const actions = Object.fromEntries(faqs.map((f) => [f.action.label, f.action]))
export const starters = [0, 2, 5, 10].map((i) => faqs[i].q)
export const greeting = "Hello! I'm OgaFarm's automated assistant. Ask me a question, or choose one below."

const ignore = new Set('a an and any are as at be can could did do does for from get give had has have hello hey hi how i if in is it its me my need no of on or our please so that the their them there they this to us want was we what when where which who why will with would you your ogafarm oga'.split(' '))
const clean = (s) => ` ${s.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `
const cut = (w) => (w.length > 4 ? w.replace(/ies$/, 'y').replace(/(ing|ers|er|ed|es|s)$/, '').replace(/e$/, '') : w.length > 3 ? w.replace(/s$/, '').replace(/e$/, '') : w)
const stem = (w) => cut(cut(w)) // twice, so that deliver, delivered and delivering match
const words = (s) => [...new Set(clean(s).split(' ').filter((w) => w && !ignore.has(w)).map(stem))]

const index = faqs.map((f) => ({ words: new Set([...words(f.keys), ...words(f.q)]), keys: new Set(words(f.keys)), phrases: f.phrases.map(clean), title: clean(f.q) }))
const spread = {}
index.forEach((e) => e.words.forEach((w) => { spread[w] = (spread[w] || 0) + 1 }))

// Finds the best built-in answer.
export function findAnswer(text) {
  const said = clean(text)
  if (/^ (hi|hello|hey|good (morning|afternoon|evening)|thanks|thank you)( there| ogafarm| so much| very much)? $/.test(said)) {
    return { a: said.includes('thank') ? "You're welcome. Is there anything else you would like to know?" : 'Hello! What would you like to know about OgaFarm?' }
  }
  const asked = words(text)
  let best = null, top = 0
  index.forEach((e, i) => {
    let score = said === e.title ? 100 : 0
    e.phrases.forEach((p) => { if (said.includes(p)) score += 3 })
    asked.forEach((w) => { if (e.words.has(w)) score += (e.keys.has(w) ? 2 : 1) / Math.sqrt(spread[w]) })
    if (score > top) { top = score; best = faqs[i] }
  })
  if (top >= 1.1) return best
  return { a: "I don't have an answer to that yet. Our team can help you on WhatsApp or at info@farmoga.com.", action: whatsapp, missed: true }
}
