export default function Logo({ className = '', ...props }) {
  return (
    <a
      href="#home"
      aria-label="Atelier Café, home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="size-8 shrink-0 transition-transform duration-500 group-hover:rotate-[24deg]"
      >
        <circle cx="16" cy="16" r="16" className="fill-crema" />
        <g transform="rotate(35 16 16)">
          <ellipse cx="16" cy="16" rx="6.2" ry="9.6" className="fill-ink" />
          <path
            d="M16 6.8C12.2 12.4 19.8 19.6 16 25.2"
            className="fill-none stroke-crema"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="font-display text-[1.35rem] font-medium italic tracking-tight">
          Atelier
        </span>
        <span className="text-[9px] font-medium uppercase tracking-[0.32em] text-crema">
          Café
        </span>
      </span>
    </a>
  )
}