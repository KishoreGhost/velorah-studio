import { Button } from './ui/button'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-40 text-center sm:py-[90px]">
      <div className="flex max-w-7xl flex-col items-center">
        <h1 id="hero-title" className="animate-fade-rise max-w-7xl font-display text-5xl leading-[0.95] tracking-[-2.46px] text-foreground sm:text-7xl md:text-8xl">
          Where <em className="not-italic text-muted-foreground">dreams</em> rise{' '}
          <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>
        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          We&apos;re designing tools for deep thinkers, bold creators, and quiet rebels. Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>
        <Button size="hero" className="liquid-glass animate-fade-rise-delay-2 mt-12">Begin Journey</Button>
      </div>
    </section>
  )
}
