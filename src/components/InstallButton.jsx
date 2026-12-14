import { useEffect, useState } from 'react'
import { Download, Share } from 'lucide-react'

// "Install app" button. Chrome/Android: uses the browser's install prompt.
// iPhone/iPad Safari has no prompt, so we show the Share → Add to Home Screen steps instead.
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream

export default function InstallButton({ className = '' }) {
  const [evt, setEvt] = useState(null)
  const [done, setDone] = useState(() => standalone())
  const [help, setHelp] = useState(false)
  useEffect(() => {
    const on = (e) => { e.preventDefault(); setEvt(e) }
    const ok = () => { setDone(true); setEvt(null) }
    window.addEventListener('beforeinstallprompt', on)
    window.addEventListener('appinstalled', ok)
    return () => { window.removeEventListener('beforeinstallprompt', on); window.removeEventListener('appinstalled', ok) }
  }, [])
  if (done || (!evt && !isIos())) return null
  async function install() {
    if (evt) { evt.prompt(); await evt.userChoice.catch(() => {}); setEvt(null) } else setHelp(!help)
  }
  return (
    <div className={className}>
      <button type="button" onClick={install} className="inline-flex items-center gap-2 rounded-full bg-aqua-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-aqua-400">
        <Download size={14} aria-hidden="true" /> Install app
      </button>
      {help && <p className="mx-auto mt-2 max-w-xs text-xs text-aqua-100/80">On iPhone: tap <Share size={12} className="inline" aria-hidden="true" /> <strong>Share</strong>, then <strong>Add to Home Screen</strong>.</p>}
    </div>
  )
}
