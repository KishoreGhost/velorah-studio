import { Button } from './ui/button'

const links = ['Home', 'Studio', 'About', 'Journal', 'Reach Us']

export function Navbar() {
  return (
    <header className="relative z-10 w-full">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <a href="#home" className="font-display text-3xl leading-none tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80">
          Velorah<sup className="ml-0.5 text-xs align-top">®</sup>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link, index) => (
            <a key={link} href={index === 0 ? '#home' : `#${link.toLowerCase().replaceAll(' ', '-')}`} aria-current={index === 0 ? 'page' : undefined} className={index === 0 ? 'text-sm text-foreground transition-colors' : 'text-sm text-muted-foreground transition-colors hover:text-foreground'}>
              {link}
            </a>
          ))}
        </div>
        <Button size="nav" className="liquid-glass">Begin Journey</Button>
      </nav>
    </header>
  )
}
