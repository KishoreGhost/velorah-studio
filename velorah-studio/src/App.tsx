import { Hero } from './components/Hero'
import { LandingSections } from './components/LandingSections'
import { Navbar } from './components/Navbar'

export default function App() { return <main className="overflow-x-hidden bg-background text-foreground"><Navbar /><Hero /><LandingSections /><footer className="flex flex-col gap-4 border-t border-white/15 px-6 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© 2026 Velorah Studio</span><span>Designed for focused work.</span></footer></main> }
