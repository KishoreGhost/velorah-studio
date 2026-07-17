import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'

const videoSource = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'

export default function App() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground">
      <video autoPlay loop muted playsInline aria-hidden="true" className="absolute inset-0 z-0 h-full w-full object-cover">
        <source src={videoSource} type="video/mp4" />
      </video>
      <Navbar />
      <Hero />
    </main>
  )
}
