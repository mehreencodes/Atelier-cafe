import Img from '../ui/Img'
import { CURRENCY } from '../../data/menu'

export default function MenuPanel({ item, index, active, onSelect, onPreview }) {
  const no = String(index + 1).padStart(2, '0')
const label = `${item.name}. ${item.description}${
  item.diet ? ` ${item.diet}.` : ''
} ${CURRENCY} ${item.price}`

  return (
    <li
      className={`relative min-h-[4.5rem] basis-0 overflow-hidden rounded-3xl bg-ink transition-[flex-grow] duration-700 ease-smooth lg:min-h-0 ${
        active ? 'grow-[6]' : 'grow'
      }`}
    >
      <button
        type="button"
        onMouseEnter={() => onPreview(item.id)}
        onMouseLeave={() => onPreview(null)}
        onFocus={() => onSelect(item.id)}
        onClick={() => onSelect(item.id)}
        aria-expanded={active}
        aria-label={label}
        tabIndex={active ? 0 : -1}
        className="absolute inset-0 block cursor-pointer text-left text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crema"
      >
        <Img
          src={item.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
            active ? 'scale-100' : 'scale-110'
          }`}
        />

        {/* Readability scrim + dim layer for collapsed strips */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-ink/30"
        />
        <span
          aria-hidden="true"
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-500 ${
            active ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Collapsed label: row on mobile, vertical text on desktop */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-5 top-0 flex h-[4.5rem] items-center gap-4 transition-opacity duration-300 lg:inset-x-0 lg:h-full lg:flex-col lg:items-center lg:justify-between lg:gap-0 lg:py-6 ${
            active ? 'pointer-events-none opacity-0' : 'opacity-100 delay-300'
          }`}
        >
          <span className="text-xs tabular-nums tracking-widest text-crema">
            {no}
          </span>
          <span className="whitespace-nowrap font-display text-xl lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl]">
            {item.name}
          </span>
          <span className="ml-auto text-sm text-paper/70 lg:hidden">
            {CURRENCY} {item.price}
          </span>
        </span>

        {/* Expanded details */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 transition-all duration-500 lg:w-[26rem] lg:p-7 ${
            active
              ? 'translate-y-0 opacity-100 delay-300'
              : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <span className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-crema">
            <span>{no}</span>
            <span className="h-px w-6 bg-crema/60" />
            <span>{item.category}</span>
            {item.tag && (
              <span className="ml-auto flex items-center gap-2 rounded-full border border-paper/25 bg-paper/10 px-3 py-1 text-paper backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-sage" />
                {item.tag}
              </span>
            )}
          </span>


          <span className="block font-display text-4xl font-medium leading-none tracking-tighter lg:text-5xl">
            {item.name}
          </span>

          <span className="block max-w-xs text-sm leading-relaxed text-paper/75">
            {item.description}
          </span>
{item.diet && (
  <span className="block text-xs text-crema">{item.diet}</span>
)}
          <span className="inline-flex w-fit rounded-full bg-crema px-4 py-1.5 text-sm font-medium text-ink">
            {CURRENCY} {item.price}
          </span>
        </span>
      </button>
    </li>
  )
}