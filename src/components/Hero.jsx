import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Button from './ui/Button'
import Img from './ui/Img'
import { cafe } from '../data/cafe'
import { images } from '../data/images'
import { CURRENCY, menuItems } from '../data/menu'
import { directionsUrl, telUrl, whatsappUrl } from '../utils/contact'
import { getOpenStatus } from '../utils/hours'

const seasonal = menuItems.find((item) => item.tag === 'Seasonal')

function Cell({ label, href, external, children }) {
  const inner = (
    <>
      <span className="block text-sm text-paper/60">{label}</span>
      <span className="mt-1 flex items-center gap-2 text-base">{children}</span>
    </>
  )
  const base = 'block py-5 sm:px-6 sm:first:pl-0'

  if (!href) return <div className={base}>{inner}</div>

  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`${base} transition-colors duration-300 hover:text-crema`}
    >
      {inner}
    </a>
  )
}

export default function Hero() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const status = getOpenStatus(now)

  return (
     <section
      id="home"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-paper"
    >
      <picture>
        <source media="(min-width: 768px)" srcSet={images.heroMain} />
        <img
          src={images.heroMobile}
          alt="A cup of latte art on a wooden table, surrounded by coffee beans"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-top md:object-[50%_65%]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/30"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-8 pt-32 md:px-10">
        <div className="fade-up">
          <h1 className="text-balance font-display text-[clamp(2.75rem,9vw,8rem)] font-light leading-[0.94] tracking-tighter">
            Good coffee.
            <span className="block text-paper/70">No ordinary days.</span>
          </h1>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="max-w-md text-lg leading-relaxed text-paper/80">
                Slow-pulled espresso, seasonal pours and a quiet corner to
                stay. Open every day.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#menu" variant="crema">
                  See the menu
                </Button>
                <Button
                  href={whatsappUrl(`Hi ${cafe.name}! I'd like to book a table.`)}
                  variant="outlineLight"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book a table
                </Button>
              </div>
            </div>

            {seasonal && (
              <a
                href="#menu"
                className="group hidden items-center gap-4 rounded-2xl bg-paper p-3 pr-5 text-ink transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-5 lg:flex lg:justify-self-end"
              >
                <span className="size-16 shrink-0 overflow-hidden rounded-xl bg-stone">
                  <Img
                    src={seasonal.image}
                    alt=""
                    className="size-full object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-mocha">Seasonal pour</span>
                  <span className="block font-display text-xl leading-tight">
                    {seasonal.name}
                  </span>
                  <span className="block text-sm text-ink/60">
                    {CURRENCY} {seasonal.price}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="ml-2 shrink-0 text-ink/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </a>
            )}
          </div>
        </div>

        {/* Practical info: is it open, where is it, how do I reach them */}
        <div className="mt-10 grid divide-y divide-paper/15 border-t border-paper/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <Cell label="Today">
            <span
              className={`size-2 shrink-0 rounded-full ${
                status.isOpen ? 'bg-sage' : 'bg-paper/40'
              }`}
            />
            {status.label}
          </Cell>
          <Cell label="Find us" href={directionsUrl()} external>
            {cafe.addressLines.join(', ')}
            <ArrowUpRight size={16} className="shrink-0 text-paper/60" />
          </Cell>
          <Cell label="Call us" href={telUrl()}>
            {cafe.phone}
          </Cell>
        </div>
      </div>
    </section>
  )
}