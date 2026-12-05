import { ArrowUpRight, Star } from 'lucide-react'
import Section from './ui/Section'
import { cafe } from '../data/cafe'
import { rating, reviews } from '../data/reviews'

function Stars({ className = '' }) {
  return (
    <span
      role="img"
      aria-label="Rated 5 out of 5"
      className={`flex gap-1 ${className}`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}

function Person({ name, note, dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-crema font-display text-lg text-ink"
      >
        {name[0]}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium">{name}</span>
        <span
          className={`block text-xs ${dark ? 'text-paper/60' : 'text-ink/65'}`}
        >
          {note}
        </span>
      </span>
    </div>
  )
}

export default function Reviews() {
  const [featured, ...rest] = reviews

  return (
    <Section id="reviews" tone="stone">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <h2 className="text-balance font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tighter">
          Loved by our regulars.
        </h2>

        <a
          href={cafe.reviewsUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-4 self-start rounded-full bg-paper py-3 pl-6 pr-5 transition-colors duration-300 hover:bg-paper/70 md:self-auto"
        >
          <span className="font-display text-5xl font-light leading-none tracking-tighter">
            {rating.score}
          </span>
          <span className="h-10 w-px bg-ink/15" />
          <span>
            <Stars className="text-mocha" />
            <span className="mt-1.5 block text-xs text-ink/65">
              {rating.count} {rating.source}
            </span>
          </span>
          <ArrowUpRight
            size={16}
            className="ml-1 text-ink/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      {/* One featured review + two smaller ones */}
      <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
        <figure className="flex flex-col justify-between rounded-card bg-ink p-8 text-paper md:p-12 lg:col-span-2 lg:row-span-2">
          <Stars className="text-crema" />

          <blockquote className="mt-10 max-w-2xl font-display text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-snug tracking-tight">
            {featured.text}
          </blockquote>

          <figcaption className="mt-12 border-t border-paper/15 pt-6">
            <Person name={featured.name} note={featured.note} dark />
          </figcaption>
        </figure>

        {rest.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col justify-between rounded-card bg-paper p-7"
          >
            <div>
              <Stars className="text-mocha" />
              <blockquote className="mt-5 font-display text-lg font-light leading-snug">
                {r.text}
              </blockquote>
            </div>
            <figcaption className="mt-8">
              <Person name={r.name} note={r.note} />
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}