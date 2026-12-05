import { useLayoutEffect, useRef, useState } from 'react'

export default function CategoryTabs({ categories, active, onChange }) {
  const listRef = useRef(null)
  const [pill, setPill] = useState(null)

  // Slide the indicator under the active tab
  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector(`[data-cat="${active}"]`)
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  return (
    <div
      ref={listRef}
      role="group"
      aria-label="Menu categories"
className="relative flex w-fit max-w-full overflow-x-auto rounded-full border border-ink/10 bg-ink/5 p-1 [scrollbar-width:none]"
    >
      {pill && (
        <span
          aria-hidden="true"
          className="absolute inset-y-1 rounded-full bg-ink transition-[left,width] duration-300 ease-out"
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {categories.map((category) => {
        const isActive = category === active
        return (
          <button
            key={category}
            type="button"
            data-cat={category}
            aria-pressed={isActive}
            onClick={() => onChange(category)}
           className={`relative z-10 shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-[13px] transition-colors duration-300 sm:px-5 sm:text-sm ${
  isActive ? 'text-paper' : 'text-ink/60 hover:text-ink'
}`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}