// "Get the OgaFarm app" window. Set the store links in APP_LINKS in data.js.
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { APP_LINKS } from '../data.js'

const stores = [['Get it on Google Play', APP_LINKS.android], ['Download on the App Store', APP_LINKS.ios]].filter(([, url]) => url)

export default function AppDialog({ reason, onClose, onEmail }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reason && !el.open) el.showModal()
    if (!reason && el.open) el.close()
  }, [reason])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="app-dialog-title"
      className="m-auto w-[min(92vw,30rem)] rounded-3xl bg-white p-0 text-ink backdrop:bg-forest-dark/70">
      <div className="relative p-7 sm:p-9">
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-mist"><X className="h-5 w-5" /></button>
        <img src="/brand/app-icon.png" alt="" width="256" height="256" className="h-20 w-20" />
        <h2 id="app-dialog-title" className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-forest-dark">Download the OgaFarm app</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">{reason}</p>
        {stores.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">{stores.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer" className="btn btn-dark">{label}</a>)}</div>
        ) : (
          <>
            <p className="mt-3 font-semibold">The app is coming soon. Leave your details and we'll tell you when you can download it.</p>
            <button type="button" onClick={() => { ref.current.close(); onEmail() }} className="btn btn-dark mt-6">Register my interest</button>
          </>
        )}
      </div>
    </dialog>
  )
}
