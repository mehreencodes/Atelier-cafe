import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import Img from './ui/Img'
import { beans } from '../data/beans'
import { images } from '../data/images'
import { CURRENCY, menuItems } from '../data/menu'

const entries = [
  ...menuItems.map((m) => ({
    key: `menu-${m.id}`,
    type: 'menu',
    id: m.id,
    title: m.name,
    meta: `${m.group} · ${m.category}`,
    price: `${CURRENCY} ${m.price}`,
    image: m.image,
    tag: m.tag,
    text: [m.name, m.group, m.category, m.description, m.diet, m.tag]
      .filter(Boolean)
      .join(' ')
      .toLowerCase(),
  })),
  ...beans.map((b) => ({
    key: `bean-${b.id}`,
    type: 'bean',
    id: b.id,
    title: b.name,
    meta: `Beans · ${b.origin}`,
    price: `${CURRENCY} ${b.price.toLocaleString('en-PK')} / 250 g`,
    image: images.beans,
    text: ['beans', 'coffee', b.name, b.kind, b.origin, b.process, b.roast, ...b.notes]
      .join(' ')
      .toLowerCase(),
  })),
]

const popular = entries.filter((e) => e.tag)

export default function SearchDialog({ open, onClose }) {
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const results = useMemo(() => {
    if (!q) return popular
    const words = q.split(/\s+/)
    return entries.filter((e) => words.every((w) => e.text.includes(w))).slice(0, 7)
  }, [q])

  // Open / close the native modal dialog
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Lock page scroll while open
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const handleClose = () => {
    setQuery('')
    onClose()
  }

  const choose = (entry) => {
    handleClose()
    requestAnimationFrame(() => {
      if (entry.type === 'menu') {
        window.dispatchEvent(
          new CustomEvent('menu:select', { detail: { id: entry.id } }),
        )
        document.getElementById('menu')?.scrollIntoView()
      } else {
        document.getElementById('beans')?.scrollIntoView()
      }
    })
  }

  // Arrow keys move between the input and the results
  const handleKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const nodes = [inputRef.current, ...listRef.current.querySelectorAll('button')]
    const index = nodes.indexOf(document.activeElement)
    if (index === -1) return
    e.preventDefault()
    const next =
      e.key === 'ArrowDown'
        ? Math.min(index + 1, nodes.length - 1)
        : Math.max(index - 1, 0)
    nodes[next].focus()
  }

  const heading = q
    ? results.length
      ? `${results.length} result${results.length > 1 ? 's' : ''}`
      : `No matches for “${query.trim()}”`
    : 'Popular right now'

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
      onKeyDown={handleKeyDown}
      aria-label="Search the menu"
      className="mx-auto mb-auto mt-[10vh] w-[min(92vw,40rem)] overflow-hidden rounded-card border border-paper/15 bg-ink p-0 text-paper backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          if (results[0]) choose(results[0])
        }}
        className="flex items-center gap-3 border-b border-paper/10 px-5 focus-within:border-crema"
      >
        <Search size={18} className="shrink-0 text-paper/60" />
        <input
          ref={inputRef}
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search drinks, food and beans"
          aria-label="Search drinks, food and beans"
          className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-paper/50 [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close search"
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-paper/10 transition-colors duration-300 hover:bg-paper/20"
        >
          <X size={16} />
        </button>
      </form>

      <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2">
        <p aria-live="polite" className="px-3 pb-2 pt-3 text-sm text-paper/60">
          {heading}
        </p>

        {results.length > 0 ? (
          <ul>
            {results.map((r) => (
              <li key={r.key}>
                <button
                  type="button"
                  onClick={() => choose(r)}
                  className="flex w-full cursor-pointer items-center gap-4 rounded-2xl p-3 text-left transition-colors duration-300 hover:bg-paper/10 focus-visible:bg-paper/10"
                >
                  <span className="size-12 shrink-0 overflow-hidden rounded-xl bg-paper/10">
                    <Img
                      src={r.image}
                      alt=""
                      className="size-full object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-lg leading-tight">
                      {r.title}
                    </span>
                    <span className="block text-sm text-paper/60">{r.meta}</span>
                  </span>
                  <span className="shrink-0 text-sm text-paper/70">{r.price}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-3 pb-4 text-paper/70">
            Try “croissant”, “vegetarian” or “filter”.
          </p>
        )}
      </div>

      <p className="border-t border-paper/10 px-5 py-3 text-xs text-paper/60">
        Press <span className="text-paper">/</span> anywhere to search ·{' '}
        <span className="text-paper">Esc</span> to close
      </p>
    </dialog>
  )
}