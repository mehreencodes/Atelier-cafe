import Img from '../ui/Img'
import { CURRENCY } from '../../data/menu'

export default function MenuItem({ item, index, active, onSelect }) {
  const select = () => onSelect(item.id)

  return (
    <li className="border-b border-ink/10">
      <button
        type="button"
        onMouseEnter={select}
        onFocus={select}
        onClick={select}
        aria-current={active ? 'true' : undefined}
        className="group grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 py-5 text-left lg:gap-8 lg:py-6"
      >
        {/* Mobile: thumbnail. Desktop: index number */}
        <span className="lg:w-8">
          <span className="block size-16 overflow-hidden rounded-2xl bg-stone lg:hidden">
            <Img
              src={item.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </span>
          <span className="hidden text-xs tabular-nums tracking-widest text-ink/40 lg:block">
            {String(index + 1).padStart(2, '0')}
          </span>
        </span>

        <span className="min-w-0">
          <span
            className={`block font-display text-3xl font-medium leading-none tracking-tighter transition-all duration-300 md:text-4xl lg:text-5xl ${
              active
                ? 'text-ink lg:translate-x-2'
                : 'text-ink lg:text-ink/30'
            }`}
          >
            {item.name}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-ink/60 lg:hidden">
            {item.description}
          </span>
        </span>

        <span
          className={`whitespace-nowrap text-sm font-medium transition-colors duration-300 ${
            active ? 'text-mocha' : 'text-mocha lg:text-ink/30'
          }`}
        >
          {CURRENCY} {item.price}
        </span>
      </button>
    </li>
  )
}