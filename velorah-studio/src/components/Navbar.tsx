import { Button } from './ui/button'

const links = [{ label: 'Home', href: '#home' }, { label: 'Studio', href: '#studio' }, { label: 'Approach', href: '#approach' }, { label: 'Journal', href: '#journal' }, { label: 'Reach Us', href: '#reach-us' }]

export function Navbar() {
  return <header className="absolute inset-x-0 top-0 z-20"><nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-8"><a href="#home" className="font-display text-3xl leading-none tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80">Velorah<sup className="ml-0.5 text-xs align-top">®</sup></a><div className="hidden items-center gap-7 md:flex">{links.map((link, index) => <a key={link.label} href={link.href} className={index === 0 ? 'text-sm text-foreground' : 'text-sm text-muted-foreground transition-colors hover:text-foreground'}>{link.label}</a>)}</div><Button size="nav" className="liquid-glass text-foreground">Begin Journey</Button></nav></header>
}
