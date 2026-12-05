import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { cafe } from '../data/cafe'
import { formatHour, getCafeTime, getOpenStatus } from '../utils/hours'

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  cafe.mapQuery,
)}&z=15&output=embed`

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  cafe.mapQuery,
)}`

const bookingUrl = `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(
  `Hi ${cafe.name}! I'd like to book a table.`,
)}`

function Row({ label, children }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-ink/15 py-5 sm:grid-cols-[7rem_1fr]">
      <dt className="text-sm text-ink/60">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  )
}

const linkClass = 'block break-words transition-colors duration-300 hover:text-mocha'

export default function VisitUs() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const status = getOpenStatus(now)
  const { day: today } = getCafeTime(now)

  return (
    <Section id="visit" tone="paper">      
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tighter">
            Come by for a coffee.
          </h2>

          <p className="mt-6 flex items-center gap-2.5 text-sm">
            <span
              className={`size-2 rounded-full ${
                status.isOpen ? 'bg-sage' : 'bg-ink/30'
              }`}
            />
            {status.label}
          </p>

          <dl className="mt-10 border-b border-ink/15">
            <Row label="Address">
              {cafe.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Row>

            <Row label="Hours">
              <ul className="space-y-1.5">
                {cafe.hours.map((h) => {
                  const isToday = h.days.includes(today)
                  return (
                    <li
                      key={h.label}
                      className={`flex justify-between gap-4 ${
                        isToday ? 'font-medium' : 'text-ink/70'
                      }`}
                    >
                      <span>{h.label}</span>
                      <span>
                        {formatHour(h.open)} – {formatHour(h.close)}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Row>

            <Row label="Contact">
              <a
                href={`tel:${cafe.phone.replace(/\s/g, '')}`}
                className={linkClass}
              >
                {cafe.phone}
              </a>
              <a href={`mailto:${cafe.email}`} className={linkClass}>
                {cafe.email}
              </a>
            </Row>

            <Row label="Follow">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {cafe.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors duration-300 hover:text-mocha"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Row>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={bookingUrl}
              variant="dark"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} />
              Book a table on WhatsApp
            </Button>
            <Button
              href={directionsUrl}
              variant="outline"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="h-80 overflow-hidden rounded-card bg-ink/10 sm:h-[28rem] lg:h-full lg:min-h-[34rem]">
            <iframe
              title={`Map showing ${cafe.name}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0 grayscale-[0.35] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}