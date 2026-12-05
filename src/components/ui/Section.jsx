const tones = {
  paper: 'bg-paper text-ink',
  stone: 'bg-stone text-ink',
  ink: 'bg-ink text-paper',
}

export default function Section({ id, tone = 'paper', className = '', children }) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={`scroll-mt-20 py-24 md:py-32 ${tones[tone]} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">{children}</div>
    </section>
  )
}