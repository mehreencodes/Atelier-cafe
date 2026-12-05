import { useState } from 'react'
import { MessageCircle, Minus, Plus } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { cafe } from '../data/cafe'
import { CURRENCY } from '../data/menu'
import {
  GRINDS,
  MAX_QTY,
  SIZES,
  beans,
  formatSize,
  priceFor,
} from '../data/beans'

const money = (n) => `${CURRENCY} ${n.toLocaleString('en-PK')}`
const grindLabel = (g) => (g === GRINDS[0] ? 'Whole bean' : `${g} grind`)

const stepBtn =
  'grid size-9 cursor-pointer place-items-center rounded-full border border-ink/20 transition-colors duration-300 hover:border-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/20'

function BeanRow({ bean, grind }) {
  const [grams, setGrams] = useState(SIZES[1])
  const [qty, setQty] = useState(1)

  const size = formatSize(grams)
  const total = priceFor(bean, grams, qty)

  const grindText =
    grind === GRINDS[0] ? 'whole bean' : `${grind.toLowerCase()} grind`
  const message = `Hi ${cafe.name}! I'd like ${qty} × ${size} ${bean.name}, ${grindText}. Total: ${money(total)}.`
  const href = `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(message)}`

  return (
    <li className="grid gap-6 border-b border-ink/15 py-8 sm:grid-cols-[1fr_16rem] sm:gap-10">
      {/* Details */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-3xl font-medium tracking-tighter md:text-4xl">
            {bean.name}
          </h3>
          <span className="text-sm text-ink/60">{bean.kind}</span>
        </div>

        <p className="mt-2 text-sm text-ink/70">
          {bean.origin} · {bean.process} process · {bean.roast} roast
        </p>

        <p className="mt-3 leading-relaxed">
          <span className="text-ink/60">Tastes like </span>
          {bean.notes.join(', ')}.
        </p>
        <p className="mt-1 text-sm text-ink/60">
          In our drinks: {bean.usedIn}
        </p>
      </div>

      {/* Order controls */}
      <div className="flex flex-col gap-4">
        <div aria-live="polite" className="sm:text-right">
          <p className="font-display text-3xl tracking-tight">{money(total)}</p>
          <p className="mt-1 text-xs text-ink/60">
            {qty} × {size} · {grindLabel(grind)}
          </p>
        </div>

        <div
          role="group"
          aria-label={`Bag size for ${bean.name}`}
          className="flex rounded-full border border-ink/15 p-0.5"
        >
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === grams}
              onClick={() => setGrams(s)}
              className={`flex-1 cursor-pointer rounded-full py-1.5 text-xs transition-colors duration-300 ${
                s === grams
                  ? 'bg-ink text-paper'
                  : 'text-ink/70 hover:text-ink'
              }`}
            >
              {formatSize(s)}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-ink/60">Quantity</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={`Fewer ${bean.name} bags`}
              disabled={qty <= 1}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className={stepBtn}
            >
              <Minus size={14} />
            </button>
            <span className="w-5 text-center tabular-nums">{qty}</span>
            <button
              type="button"
              aria-label={`More ${bean.name} bags`}
              disabled={qty >= MAX_QTY}
              onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
              className={stepBtn}
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

      <Button
  href={href}
  variant="dark"
  target="_blank"
  rel="noreferrer"
  aria-label={`Order ${qty} × ${size} ${bean.name} on WhatsApp`}
  className="w-full"
>
          <MessageCircle size={16} />
          Order on WhatsApp
        </Button>
      </div>
    </li>
  )
}

export default function Beans() {
  const [grind, setGrind] = useState(GRINDS[0])

  return (
    <Section id="beans" tone="paper">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Intro + grind choice */}
        <div className="lg:col-span-4">
          <h2 className="text-balance font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tighter">
            Take a bag home.
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink/70">
            We roast in small batches and sell fresh bags at the counter. Pick
            a size, tell us how you brew and we’ll grind it for you.
          </p>

          <fieldset className="mt-8">
            <legend className="text-sm text-ink/60">How do you brew?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {GRINDS.map((g) => (
                <label key={g} className="cursor-pointer">
                  <input
                    type="radio"
                    name="grind"
                    value={g}
                    checked={grind === g}
                    onChange={() => setGrind(g)}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-ink/20 px-4 py-2.5 text-sm transition-colors duration-300 hover:border-ink/50 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-mocha peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-paper">
                    {g}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <p className="mt-6 text-sm text-ink/60">
            Collect at the counter, or ask us about delivery. Want a different
            amount? Message us and we’ll sort it out.
          </p>
        </div>

        {/* Bean list */}
        <ul className="border-t border-ink/15 lg:col-span-8">
          {beans.map((bean) => (
            <BeanRow key={bean.id} bean={bean} grind={grind} />
          ))}
        </ul>
      </div>
    </Section>
  )
}