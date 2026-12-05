const variants = {
  primary: 'bg-mocha text-paper hover:bg-ink',
  dark: 'bg-ink text-paper hover:bg-mocha',
  crema: 'bg-crema text-ink hover:bg-paper',
  outline: 'border border-ink/25 text-ink hover:bg-ink hover:text-paper',
  outlineLight: 'border border-paper/35 text-paper hover:bg-paper hover:text-ink',
}

export default function Button({
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      {...(!href && { type: 'button' })}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}