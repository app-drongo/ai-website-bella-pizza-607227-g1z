import Hero from '@/components/sections/home/Hero'
import Portfolio from '@/components/sections/home/Portfolio'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="custom">
        <Portfolio />
      </section>
      <section id="portfolio">
        <Contact />
      </section>
    </>
  )
}