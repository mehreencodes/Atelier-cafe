import Button from './ui/Button'
import Img from './ui/Img'
import { images } from '../data/images'

const facts = [
  { value: '18 g', label: 'Fresh dose, every shot' },
  { value: '28 sec', label: 'For the perfect pull' },
  { value: '3', label: 'Beans, roasted in small batches' },
]

export default function Story() {
  return (
    <section id="story" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-12">
        {/* Text */}
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-sm uppercase tracking-widest text-mocha">
            <span className="h-px w-8 bg-mocha" />
            Our story
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-light leading-[1.05] tracking-tight">
            A small café with
            <span className="block text-mocha">a slow way of doing things.</span>
          </h2>

          <div className="mt-8 max-w-lg space-y-4 text-lg leading-relaxed text-ink/75">
            <p>
              We started Atelier with one idea: coffee should never feel
              rushed. Every bean is weighed, every shot is timed and every cup
              is poured by someone who cares how it tastes.
            </p>
            <p>
              Come for a quick espresso or stay the whole afternoon. The window
              seat is yours.
            </p>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-ink/15 pt-8">
            {facts.map((f) => (
              <div key={f.value}>
                <dt className="font-display text-3xl font-light tracking-tight md:text-4xl">
                  {f.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-ink/60 md:text-sm">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <Button href="#coffee" variant="dark">
              Discover our coffee
            </Button>
          </div>
        </div>

        {/* Arch image + small round photo */}
        <div className="relative lg:col-span-5 lg:col-start-8">
          <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-stone">
            <Img
              src={images.baristaPour}
              alt="Barista pouring milk into an espresso"
              className="size-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden size-36 overflow-hidden rounded-full border-8 border-paper bg-stone sm:block">
            <Img
              src={images.beans}
              alt=""
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}