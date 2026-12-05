import { useEffect, useRef, useState } from 'react'
import CategoryTabs from './CategoryTabs'
import MenuPanel from './MenuPanel'
import Section from '../ui/Section'
import { groups, menuItems } from '../../data/menu'

// Wait briefly before expanding on hover, so sweeping the mouse across
// the strips doesn't make them flicker open and shut.
const HOVER_INTENT_MS = 90

const byGroup = (group) => menuItems.filter((item) => item.group === group)

export default function Menu() {
  const [group, setGroup] = useState(groups[0])
  const [selectedId, setSelectedId] = useState(byGroup(groups[0])[0].id)
  const listRef = useRef(null)
  const timer = useRef(null)

  const items = byGroup(group)
  const selected = items.find((item) => item.id === selectedId) ?? items[0]
  const noun = group === 'Food' ? 'dishes' : 'drinks'

  useEffect(() => () => clearTimeout(timer.current), [])

    // Lets the site search jump straight to a menu item
  useEffect(() => {
    const onSelect = (e) => {
      const item = menuItems.find((m) => m.id === e.detail?.id)
      if (!item) return
      setGroup(item.group)
      setSelectedId(item.id)
    }
    window.addEventListener('menu:select', onSelect)
    return () => window.removeEventListener('menu:select', onSelect)
  }, [])
  const select = (id) => {
    clearTimeout(timer.current)
    setSelectedId(id)
  }

  // id = start hover intent, null = pointer left (cancel)
  const preview = (id) => {
    clearTimeout(timer.current)
    if (id) timer.current = setTimeout(() => setSelectedId(id), HOVER_INTENT_MS)
  }

  const changeGroup = (next) => {
    clearTimeout(timer.current)
    setGroup(next)
    setSelectedId(byGroup(next)[0].id)
  }

  // Arrow / Home / End move focus between strips (focus selects the strip)
  const handleKeyDown = (e) => {
    const steps = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    const buttons = [...listRef.current.querySelectorAll('button')]
    const current = buttons.indexOf(document.activeElement)
    if (current === -1) return

    let target
    if (e.key in steps) {
      target = (current + steps[e.key] + buttons.length) % buttons.length
    } else if (e.key === 'Home') {
      target = 0
    } else if (e.key === 'End') {
      target = buttons.length - 1
    } else {
      return
    }

    e.preventDefault()
    buttons[target].focus()
  }

  return (
    <Section id="menu" tone="paper">
      <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-[clamp(2.75rem,10vw,8.5rem)] font-medium leading-[0.85] tracking-tighter">
          Our menu
          <sup className="ml-2 align-top font-body text-sm font-normal tracking-widest text-mocha md:text-base">
            ({String(items.length).padStart(2, '0')})
          </sup>
        </h2>

        <CategoryTabs
          categories={groups}
          active={group}
          onChange={changeGroup}
        />
      </div>

      <ul
        ref={listRef}
        onKeyDown={handleKeyDown}
        aria-label={`Our ${group.toLowerCase()}`}
        className="flex h-[42rem] flex-col gap-2 lg:h-[36rem] lg:flex-row lg:gap-3"
      >
        {items.map((item, i) => (
          <MenuPanel
            key={item.id}
            item={item}
            index={i}
            active={item.id === selected.id}
            onSelect={select}
            onPreview={preview}
          />
        ))}
      </ul>

      <p className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-ink/60">
        <span aria-live="polite">
          {items.length} {noun}
        </span>
        <span>Allergies? Please tell us when you order.</span>
      </p>
    </Section>
  )
}