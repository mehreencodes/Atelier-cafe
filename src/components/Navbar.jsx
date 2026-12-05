import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Menu as MenuIcon, Phone, Search, X } from 'lucide-react'
import Button from './ui/Button'
import Logo from './Logo'
import SearchDialog from './SearchDialog'
import { navLinks as links } from '../data/nav'
import { telUrl } from '../utils/contact'

const iconBtn =
  'size-11 cursor-pointer place-items-center rounded-full bg-paper/10 text-paper transition-colors duration-300 hover:bg-paper/20 md:size-10'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [pill, setPill] = useState(null)
  const listRef = useRef(null)
  const toggleRef = useRef(null)
  const overlayRef = useRef(null)

  // Glass bar once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Sliding indicator: measure the active link
  const measure = useCallback(() => {
    const el = listRef.current?.querySelector(`[data-id="${active}"]`)
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
  }, [active])

  useLayoutEffect(() => {
    measure()
  }, [measure])

  useEffect(() => {
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  // Mobile overlay: lock scroll + Escape closes it and returns focus to the toggle
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // While the mobile menu is open: page behind it is inert, focus moves inside
  useEffect(() => {
    if (!open) return
    const behind = document.querySelectorAll(
      'main, footer, nav[aria-label="Quick actions"]',
    )
    behind.forEach((el) => {
      el.inert = true
    })
    overlayRef.current?.querySelector('a')?.focus()
    return () => {
      behind.forEach((el) => {
        el.inert = false
      })
    }
  }, [open])

  // Search shortcuts: "/" or Ctrl/Cmd + K
  useEffect(() => {
    const onKey = (e) => {
      const el = document.activeElement
      const typing =
        /^(input|textarea|select)$/i.test(el?.tagName ?? '') ||
        el?.isContentEditable
      const isShortcut =
        (e.key === '/' && !typing) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')

      if (isShortcut) {
        e.preventDefault()
        setOpen(false)
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)
  const openSearch = () => {
    setOpen(false)
    setSearchOpen(true)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled && !open
            ? 'border-paper/10 bg-ink/75 backdrop-blur-md'
            : 'border-transparent'
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 text-paper md:grid md:grid-cols-[1fr_auto_1fr] md:px-10"
        >
          <Logo onClick={close} />

          <ul
            ref={listRef}
            className="relative hidden items-center rounded-full border border-paper/15 bg-paper/10 p-1 backdrop-blur-md md:flex"
          >
            {pill && (
              <span
                aria-hidden="true"
                className="absolute inset-y-1 rounded-full bg-paper/15 transition-[left,width] duration-300 ease-out"
                style={{ left: pill.left, width: pill.width }}
              />
            )}
            {links.map((l) => {
              const id = l.href.slice(1)
              const isActive = active === id
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-id={id}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative z-10 block rounded-full px-3 py-2 text-sm transition-colors duration-300 lg:px-4 ${
                      isActive ? 'text-paper' : 'text-paper/60 hover:text-paper'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search the menu"
              aria-keyshortcuts="/"
              className={`${iconBtn} grid`}
            >
              <Search size={18} />
            </button>
            <a
              href={telUrl()}
              aria-label="Call us"
              className={`${iconBtn} hidden lg:grid`}
            >
              <Phone size={17} />
            </a>
            <Button
              href="#visit"
              variant="crema"
              className="hidden md:inline-flex"
            >
              Visit us
            </Button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`${iconBtn} grid md:hidden`}
            >
              {open ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        ref={overlayRef}
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between gap-10 overflow-y-auto bg-ink px-6 pb-10 pt-28 text-paper transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li key={l.href} className="border-b border-paper/10">
              <a
                href={l.href}
                onClick={close}
                className="flex items-baseline gap-4 py-3 font-display text-4xl font-medium tracking-tighter transition-colors duration-300 hover:text-crema min-[400px]:py-4 min-[400px]:text-5xl"
              >
                <span className="font-body text-xs tracking-[0.2em] text-crema">
                  0{i + 1}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="font-serif text-3xl font-light italic text-crema">
          No ordinary days.
        </p>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}