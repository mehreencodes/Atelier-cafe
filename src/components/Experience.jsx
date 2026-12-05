import { useEffect, useRef, useState } from 'react'
import Img from './ui/Img'
import Section from './ui/Section'
import { images } from '../data/images'

const steps = [
  {
    label: 'The grind',
    text: 'Every shot starts with beans ground fresh, just before they’re pulled.',
    meta: 'Ground to order',
    image: images.beans,
    alt: 'A portafilter filled with freshly ground coffee',
  },
  {
    label: 'The pull',
    text: 'We dial in our espresso every morning until it tastes sweet, rich and balanced.',
    meta: 'Dialed in daily',
    image: images.latteArt,
    alt: 'A fresh espresso in a white cup',
  },
  {
    label: 'The pour',
    text: 'Milk steamed until silky, then poured slowly and finished with a little pattern.',
    meta: 'Silky microfoam',
    image: images.cupCloseup,
    alt: 'Two cups of latte art on a wooden tray',
  },
  {
    label: 'The room',
    text: 'Warm light, wooden tables and a window seat that’s always worth the wait.',
    meta: 'Stay as long as you like',
    image: images.interior,
    alt: 'A table by the window with a French press and cups',
  },
]

const pad = (n) => String(n).padStart(2, '0')

function Visual({ active }) {
  return (
    <div className="relative h-[calc(100svh-8rem)] max-h-[44rem] overflow-hidden rounded-card bg-paper/10">
      {steps.map((s, i) => (
        <Img
          key={s.label}
          src={s.image}
          alt={i === active ? s.alt : ''}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
            i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
        />
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-ink/30"
      />

      {/* Progress */}
      <div aria-hidden="true" className="absolute inset-x-6 top-6 flex gap-2">
        {steps.map((s, i) => (
          <span
            key={s.label}
            className="h-0.5 flex-1 overflow-hidden rounded-full bg-paper/25"
          >
            <span
              className={`block h-full origin-left bg-crema transition-transform duration-500 ${
                i <= active ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </span>
        ))}
      </div>

      {/* Counter chip */}
      <p
        aria-hidden="true"
        className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full border border-paper/20 bg-ink/55 py-2 pl-4 pr-5 text-xs backdrop-blur-md"
      >
        <span className="tabular-nums text-crema">
          {pad(active + 1)} / {pad(steps.length)}
        </span>
        {steps[active].label}
      </p>
    </div>
  )
}

function Step({ step, index, active }) {
  return (
    <li
      data-step
      data-index={index}
      className="lg:flex lg:min-h-[calc(100svh-8rem)] lg:items-center"
    >
      <div
        className={`transition-opacity duration-500 ${
          active ? 'lg:opacity-100' : 'lg:opacity-50'
        }`}
      >
        {/* Mobile photo (desktop uses the sticky frame) */}
        <div className="mb-6 aspect-[4/3] overflow-hidden rounded-3xl bg-paper/10 lg:hidden">
          <Img
            src={step.image}
            alt={step.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <p
          aria-hidden="true"
          className={`font-display text-8xl font-light leading-none tracking-tighter text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_var(--color-crema)] md:text-[9rem] ${
            active ? 'lg:text-crema' : ''
          }`}
        >
          {pad(index + 1)}
        </p>

        <h3 className="mt-5 font-display text-4xl font-medium tracking-tighter md:text-6xl">
          {step.label}
        </h3>
        <p className="mt-4 max-w-sm leading-relaxed text-paper/70">
          {step.text}
        </p>
        <p className="mt-6 flex items-center gap-3 text-sm text-crema">
          <span className="h-px w-8 bg-crema" />
          {step.meta}
        </p>
      </div>
    </li>
  )
}

export default function Experience() {
  const [active, setActive] = useState(0)
  const listRef = useRef(null)

  // Active step = the one crossing the middle of the viewport
  useEffect(() => {
    const items = listRef.current?.querySelectorAll('[data-step]')
    if (!items?.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )

    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="coffee" tone="ink">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 className="text-balance font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tighter lg:col-span-8">
          From bean to cup.
        </h2>
        <p className="max-w-xs leading-relaxed text-paper/65 lg:col-span-4 lg:justify-self-end">
          Good coffee takes patience. Here’s what happens before every cup
          reaches your table.
        </p>
      </div>

      {/* Sticky visual + scrolling steps */}
      <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-24">
            <Visual active={active} />
          </div>
        </div>

        <ol
          ref={listRef}
          className="flex flex-col gap-20 lg:col-span-6 lg:gap-0"
        >
          {steps.map((step, i) => (
            <Step
              key={step.label}
              step={step}
              index={i}
              active={i === active}
            />
          ))}
        </ol>
      </div>
    </Section>
  )
}