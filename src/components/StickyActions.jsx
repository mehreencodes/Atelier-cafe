import { useEffect, useState } from 'react'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { cafe } from '../data/cafe'
import { directionsUrl, telUrl, whatsappUrl } from '../utils/contact'

// "In view" rules: the hero counts until it is mostly scrolled away,
// the Visit section counts as soon as it reaches the upper 60% of the screen.
const HERO_OPTIONS = { threshold: 0.15 }
const VISIT_OPTIONS = { rootMargin: '0px 0px -40% 0px' }

function useInView(id, options) {
  const [inView, setInView] = useState(id === 'home')

  useEffect(() => {
    const el = document.getElementById(id)
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      options,
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [id, options])

  return inView
}

function Action({ href, icon: Icon, primary = false, external = false, children }) {
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`flex min-h-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium transition-colors duration-300 ${
        primary
          ? 'bg-crema text-ink hover:bg-paper'
          : 'bg-paper/10 text-paper hover:bg-paper/20'
      }`}
    >
      <Icon size={17} />
      {children}
    </a>
  )
}

export default function StickyActions() {
  const inHero = useInView('home', HERO_OPTIONS)
  const inVisit = useInView('visit', VISIT_OPTIONS)
  const visible = !inHero && !inVisit

  return (
    <nav
      aria-label="Quick actions"
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-paper/10 bg-ink/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-transform duration-300 ease-smooth md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid grid-cols-[1fr_1fr_1.5fr] gap-2 p-2">
        <Action href={telUrl()} icon={Phone}>
          Call
        </Action>
        <Action href={directionsUrl()} icon={MapPin} external>
          Directions
        </Action>
        <Action
          href={whatsappUrl(`Hi ${cafe.name}!`)}
          icon={MessageCircle}
          primary
          external
        >
          WhatsApp
        </Action>
      </div>
    </nav>
  )
}