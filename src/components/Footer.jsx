import { navLinks } from '../data/nav'

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:px-10 md:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="font-serif text-3xl font-light italic text-crema md:text-4xl">
            Good coffee. No ordinary days.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition-colors duration-300 hover:text-crema"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1000 130"
          className="mt-16 block w-full select-none overflow-visible"
        >
          <text
            x="0"
            y="112"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="128"
            fontWeight="600"
            className="fill-paper/[0.07] font-display"
          >
            ATELIER CAFÉ
          </text>
        </svg>
      </div>


      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 pb-28 pt-6 text-xs text-paper/50 sm:flex-row sm:justify-between md:px-10 md:pb-6">
          <p>© {new Date().getFullYear()} Atelier Café. All rights reserved.</p>
          <p>Slow coffee. Good company.</p>
        </div>
      </div>
    </footer>
  )
}