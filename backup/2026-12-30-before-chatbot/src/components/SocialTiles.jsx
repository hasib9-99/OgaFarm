// Picture for "Digital Storefronts and Social Commerce": the channels a storefront link can be shared on.
import { Store } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon, XIcon, YoutubeIcon } from './BrandIcons.jsx'

const tiles = [
  ['WhatsApp', WhatsAppIcon, 'linear-gradient(145deg,#5df08d,#16a34a)', '13%', '24%', -12],
  ['Facebook', FacebookIcon, 'linear-gradient(145deg,#5aa2ff,#0b5fd8)', '32%', '70%', 8],
  ['Instagram', InstagramIcon, 'linear-gradient(145deg,#8a3ab9,#e1306c 50%,#fbb040)', '31%', '20%', 9],
  ['TikTok', TikTokIcon, 'linear-gradient(145deg,#3b3b42,#050507)', '69%', '22%', -8],
  ['X', XIcon, 'linear-gradient(145deg,#4a4a52,#08080a)', '68%', '72%', -9],
  ['YouTube', YoutubeIcon, 'linear-gradient(145deg,#ff6b5e,#d90d0d)', '87%', '30%', 12],
]

export default function SocialTiles() {
  return (
    <div role="img" aria-label="Share your storefront on WhatsApp, Facebook, Instagram, TikTok, X and YouTube" className="relative h-full overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#2c6b45,#0a2616_70%)]">
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#ffe08a] to-maize text-forest-dark shadow-[0_14px_0_#b9851a,0_30px_40px_rgb(0_0_0/0.45)] sm:h-36 sm:w-36">
        <Store className="h-12 w-12 sm:h-16 sm:w-16" strokeWidth={1.75} />
        <span className="mt-1 text-sm font-bold sm:text-base">Your store</span>
      </div>
      {tiles.map(([name, Icon, background, left, top, turn], i) => (
        <span key={name} className="social-tile absolute -ml-7 -mt-7 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[inset_0_2px_3px_rgb(255_255_255/0.45),0_9px_0_rgb(0_0_0/0.35),0_20px_24px_rgb(0_0_0/0.4)] sm:-ml-10 sm:-mt-10 sm:h-20 sm:w-20 sm:rounded-3xl"
          style={{ background, left, top, rotate: `${turn}deg`, animationDelay: `${i * -0.7}s` }}>
          <Icon className="h-7 w-7 sm:h-10 sm:w-10" />
        </span>
      ))}
    </div>
  )
}
